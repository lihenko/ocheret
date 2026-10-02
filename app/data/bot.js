import { Bot, session, InlineKeyboard } from "grammy";
import { conversations, createConversation } from "@grammyjs/conversations";
import { prisma } from "./prisma";
import { prismaSessionStorage } from "./session-storage";
import { REGION_LABELS } from "./regions";
import {
  formatGroupMessage,
  formatPrivateOrderMessage,
  calculateRating,
  MAX_ACTIVE_ORDERS_PER_MASTER,
} from "./format";

const token = process.env.TELEGRAM_BOT_TOKEN;
if (!token) {
  throw new Error("TELEGRAM_BOT_TOKEN не задано в змінних середовища");
}

// Один інстанс на весь застосунок (важливо для "теплих" serverless-викликів).
let cachedBot;

export function createDispatchBot() {
  if (cachedBot) return cachedBot;

  const bot = new Bot(token);

  bot.use(
    session({
      initial: () => ({}),
      storage: prismaSessionStorage("dispatch"),
    })
  );
  bot.use(conversations());
  // ВАЖЛИВО: createConversation() має бути зареєстрований РАНІШЕ будь-яких
  // хендлерів, що викликають ctx.conversation.enter(...) — інакше enter()
  // мовчки нічого не робить (саме це й ламало кнопки "Виконано"/"Відмовитись").
  bot.use(createConversation(declineConversation, "declineConversation"));
  bot.use(createConversation(completeConversation, "completeConversation"));

  // ---------- /start (з payload region: kamyanske / dnipro) ----------
  bot.command("start", async (ctx) => {
    const tgId = ctx.from?.id;
    if (!tgId) return;

    const payload = ctx.match?.toString().trim().toLowerCase();
    const region = payload === "kamyanske" ? "KAMYANSKE" : payload === "dnipro" ? "DNIPRO" : null;

    const existing = await prisma.master.findUnique({ where: { telegramId: BigInt(tgId) } });
    if (existing) {
      await ctx.reply(`Ви вже зареєстровані як майстер (${REGION_LABELS[existing.region]}).`);
      return;
    }

    if (!region) {
      const me = await ctx.api.getMe();
      await ctx.reply(
        [
          "Щоб зареєструватись, перейдіть за посиланням для свого міста:",
          `Кам'янське: https://t.me/${me.username}?start=kamyanske`,
          `Дніпро: https://t.me/${me.username}?start=dnipro`,
        ].join("\n")
      );
      return;
    }

    await prisma.master.create({
      data: {
        telegramId: BigInt(tgId),
        region,
        username: ctx.from?.username,
        fullName: [ctx.from?.first_name, ctx.from?.last_name].filter(Boolean).join(" "),
      },
    });
    await ctx.reply(
      `Вітаю! Ви зареєстровані як майстер (${REGION_LABELS[region]}). Тепер ви отримуватимете деталі заявок у приватні повідомлення, коли берете їх у роботу.`
    );
  });

  bot.command("mystats", async (ctx) => {
    const tgId = ctx.from?.id;
    if (!tgId) return;
    const master = await prisma.master.findUnique({ where: { telegramId: BigInt(tgId) } });
    if (!master) {
      await ctx.reply("Ви ще не зареєстровані. Натисніть /start.");
      return;
    }
    const activeCount = await prisma.order.count({
      where: { masterId: master.id, status: "IN_PROGRESS" },
    });
    await ctx.reply(
      [
        `👤 <b>${master.fullName ?? "Майстер"}</b> (${REGION_LABELS[master.region]})`,
        `⭐️ Рейтинг: ${master.rating.toFixed(2)} / 5`,
        `✅ Виконано: ${master.completedCount}`,
        `❌ Відмов: ${master.declinedCount}`,
        `📦 Активних заявок: ${activeCount} / ${MAX_ACTIVE_ORDERS_PER_MASTER}`,
      ].join("\n"),
      { parse_mode: "HTML" }
    );
  });

  // ---------- /welcome — тільки для груп, постить закріплене повідомлення з кнопкою ----------
  // Викликати вручну одноразово в кожній групі (Кам'янське/Дніпро), написавши в групі "/welcome".
  // Бот сам визначає регіон по chat_id групи (звіряє з TELEGRAM_CHAT_KAMYANSKE/DNIPRO)
  // і одразу закріплює повідомлення (потрібні права адміна з дозволом pin messages).
  bot.command("welcome", async (ctx) => {
    if (ctx.chat.type !== "group" && ctx.chat.type !== "supergroup") {
      await ctx.reply("Цю команду треба викликати всередині групи майстрів, не в приваті.");
      return;
    }

    const chatId = String(ctx.chat.id);
    let region;
    if (chatId === process.env.TELEGRAM_CHAT_KAMYANSKE) region = "KAMYANSKE";
    else if (chatId === process.env.TELEGRAM_CHAT_DNIPRO) region = "DNIPRO";

    if (!region) {
      await ctx.reply(
        `Ця група (chat_id: ${chatId}) не збігається з TELEGRAM_CHAT_KAMYANSKE чи TELEGRAM_CHAT_DNIPRO в .env — онови env і перезапусти застосунок.`
      );
      return;
    }

    const me = await ctx.api.getMe();
    const startParam = region === "KAMYANSKE" ? "kamyanske" : "dnipro";
    const link = `https://t.me/${me.username}?start=${startParam}`;

    const keyboard = new InlineKeyboard().url("📲 Зареєструватися як майстер", link);

    const sent = await ctx.reply(
      [
        "👋 Ласкаво просимо, майстри!",
        "",
        "Тут публікуються нові заявки з сайту ocheret.dp.ua.",
        "Щоб брати заявки в роботу і отримувати телефони клієнтів у приват —",
        "спочатку натисніть кнопку нижче (один раз, потрібно для роботи бота):",
        "",
        "Далі все просто:",
        "✅ Взяти в роботу — заявка закріплюється за вами, телефон приходить у приват",
        "❌ Відмовитись — вкажіть причину, заявка повернеться в загальний список",
        "📸 Виконано — надішліть 2-3 фото (до/після)",
        "",
        "⚠️ Одночасно в роботі — не більше 5 заявок. /mystats — перевірити рейтинг.",
      ].join("\n"),
      { reply_markup: keyboard }
    );

    try {
      await ctx.api.pinChatMessage(ctx.chat.id, sent.message_id);
    } catch {
      await ctx.reply("(Не вдалось закріпити повідомлення автоматично — закріпіть вручну.)");
    }
  });

  // ---------- Взяти в роботу ----------
  bot.callbackQuery(/^take:(\d+)$/, async (ctx) => {
    const orderId = Number(ctx.match[1]);
    const tgId = ctx.from.id;

    const master = await prisma.master.findUnique({ where: { telegramId: BigInt(tgId) } });
    if (!master) {
      await ctx.answerCallbackQuery({
        text: "Спочатку напишіть боту /start в особисті повідомлення.",
        show_alert: true,
      });
      return;
    }

    const orderPeek = await prisma.order.findUnique({ where: { id: orderId } });
    if (orderPeek && orderPeek.region !== master.region) {
      await ctx.answerCallbackQuery({
        text: `Ця заявка з іншого міста (${REGION_LABELS[orderPeek.region]}), ви зареєстровані на ${REGION_LABELS[master.region]}.`,
        show_alert: true,
      });
      return;
    }

    // ЗАГОТОВКА ПІД АБОНПЛАТУ (поки не активна):
    // якщо колись зробиш доступ до "Взяти в роботу" платним по місячній підписці —
    // перевірка йде саме тут, ДО спроби updateMany нижче:
    //
    // const subscriptionRequired = process.env.SUBSCRIPTION_REQUIRED === "true";
    // const hasActiveSubscription =
    //   master.subscriptionExpiresAt && master.subscriptionExpiresAt > new Date();
    // if (subscriptionRequired && !hasActiveSubscription) {
    //   await ctx.answerCallbackQuery({
    //     text: "Ваша підписка не активна. Оформіть доступ, щоб брати заявки.",
    //     show_alert: true,
    //   });
    //   return;
    // }
    //
    // Саму оплату (прийом платежу й продовження subscriptionExpiresAt на +30 днів)
    // варто робити окремою командою типу /pay або через Telegram Payments API,
    // не всередині цього хендлера.

    const activeCount = await prisma.order.count({
      where: { masterId: master.id, status: "IN_PROGRESS" },
    });
    if (activeCount >= MAX_ACTIVE_ORDERS_PER_MASTER) {
      await ctx.answerCallbackQuery({
        text: `У вас вже ${MAX_ACTIVE_ORDERS_PER_MASTER} заявок у роботі. Завершіть попередні, перш ніж брати нові.`,
        show_alert: true,
      });
      return;
    }

    // Атомарно: беремо заявку тільки якщо вона все ще NEW.
    const result = await prisma.order.updateMany({
      where: { id: orderId, status: "NEW" },
      data: { status: "IN_PROGRESS", masterId: master.id, takenAt: new Date() },
    });

    if (result.count === 0) {
      await ctx.answerCallbackQuery({
        text: "Цю заявку вже взяв інший майстер.",
        show_alert: true,
      });
      return;
    }

    const order = await prisma.order.findUniqueOrThrow({
      where: { id: orderId },
      include: { master: true },
    });

    try {
      await ctx.editMessageText(formatGroupMessage(order), { parse_mode: "HTML" });
    } catch {
      // повідомлення могло бути вже змінене — не критично
    }

    await ctx.answerCallbackQuery({ text: "Заявку взято в роботу! Деталі надіслано в особисті." });

    const keyboard = new InlineKeyboard()
      .text("✅ Виконано", `complete:${order.id}`)
      .text("❌ Відмовитись", `decline:${order.id}`);

    try {
      await ctx.api.sendMessage(tgId, formatPrivateOrderMessage(order), {
        parse_mode: "HTML",
        reply_markup: keyboard,
      });
    } catch {
      await ctx.api.sendMessage(
        ctx.chat.id,
        `⚠️ Не вдалося написати майстру @${ctx.from.username ?? tgId} в приват. Майстре, напишіть боту /start!`
      );
    }
  });

  // ---------- Відмовитись ----------
  bot.callbackQuery(/^decline:(\d+)$/, async (ctx) => {
    try {
      const orderId = Number(ctx.match[1]);
      await ctx.answerCallbackQuery();
      await ctx.conversation.enter("declineConversation", { orderId });
    } catch (e) {
      console.error("decline callbackQuery error:", e);
      await ctx.reply(`⚠️ DEBUG (decline entry): ${e instanceof Error ? e.stack : String(e)}`);
    }
  });

  async function declineConversation(conversation, ctx, args) {
    const { orderId } = args;
    await ctx.reply("Напишіть, будь ласка, причину відмови від заявки (одним повідомленням):");
    const { message } = await conversation.waitFor("message:text");
    const reason = message.text.trim();

    await conversation.external(async () => {
      const tgId = ctx.from.id;
      const master = await prisma.master.findUniqueOrThrow({ where: { telegramId: BigInt(tgId) } });
      const order = await prisma.order.findUniqueOrThrow({ where: { id: orderId } });

      if (order.masterId !== master.id || order.status !== "IN_PROGRESS") {
        await ctx.reply("Ця заявка вже не закріплена за вами.");
        return;
      }

      await prisma.$transaction([
        prisma.orderDecline.create({ data: { orderId, masterId: master.id, reason } }),
        prisma.order.update({
          where: { id: orderId },
          data: {
            status: "NEW",
            masterId: null,
            takenAt: null,
            declineCount: { increment: 1 },
          },
        }),
        prisma.master.update({
          where: { id: master.id },
          data: { declinedCount: { increment: 1 } },
        }),
      ]);

      const updatedMaster = await prisma.master.findUniqueOrThrow({ where: { id: master.id } });
      await prisma.master.update({
        where: { id: master.id },
        data: { rating: calculateRating(updatedMaster.completedCount, updatedMaster.declinedCount) },
      });

      const updatedOrder = await prisma.order.findUniqueOrThrow({ where: { id: orderId } });

      if (updatedOrder.groupChatId && updatedOrder.groupMessageId) {
        const keyboard = new InlineKeyboard().text("✅ Взяти в роботу", `take:${orderId}`);
        try {
          await ctx.api.editMessageText(
            Number(updatedOrder.groupChatId),
            updatedOrder.groupMessageId,
            formatGroupMessage(updatedOrder),
            { parse_mode: "HTML", reply_markup: keyboard }
          );
        } catch {
          // ignore
        }
      }

      await ctx.reply(`Заявку #${orderId} знято з вас. Причина збережена, дякую.`);
    });
  }

  // ---------- Виконано ----------
  bot.callbackQuery(/^complete:(\d+)$/, async (ctx) => {
    try {
      const orderId = Number(ctx.match[1]);
      await ctx.answerCallbackQuery();
      await ctx.conversation.enter("completeConversation", { orderId });
    } catch (e) {
      console.error("complete callbackQuery error:", e);
      await ctx.reply(`⚠️ DEBUG (complete entry): ${e instanceof Error ? e.stack : String(e)}`);
    }
  });

  async function completeConversation(conversation, ctx, args) {
    const { orderId } = args;

    // ---- Крок 1: фото "ДО" ----
    await ctx.reply(
      `Спочатку надішліть фото "ДО" для заявки #${orderId} — 1 або 2 фото, кожне окремим повідомленням.\nКоли закінчите з фото "ДО" — напишіть "далі".`
    );

    const beforePhotos = [];
    while (true) {
      const update = await conversation.waitFor(["message:photo", "message:text"]);
      if (update.message?.photo) {
        if (beforePhotos.length >= 2) {
          await ctx.reply(`Досить, максимум 2 фото "ДО". Напишіть "далі", щоб перейти до фото "ПІСЛЯ".`);
          continue;
        }
        const largest = update.message.photo[update.message.photo.length - 1];
        beforePhotos.push({ fileId: largest.file_id });
        await ctx.reply(`Фото "ДО" додано (${beforePhotos.length}/2). Ще одне або напишіть "далі".`);
        continue;
      }
      const text = update.message?.text?.trim().toLowerCase();
      if (text === "далі") {
        if (beforePhotos.length === 0) {
          await ctx.reply(`Потрібно щонайменше 1 фото "ДО", перш ніж переходити далі.`);
          continue;
        }
        break;
      }
    }

    // ---- Крок 2: фото "ПІСЛЯ" — рівно стільки ж, скільки було "ДО" ----
    await ctx.reply(
      `Тепер надішліть стільки ж фото "ПІСЛЯ" (${beforePhotos.length} шт.), кожне окремим повідомленням.`
    );

    const afterPhotos = [];
    while (afterPhotos.length < beforePhotos.length) {
      const update = await conversation.waitFor("message:photo");
      const largest = update.message.photo[update.message.photo.length - 1];
      afterPhotos.push({ fileId: largest.file_id });
      await ctx.reply(`Фото "ПІСЛЯ" додано (${afterPhotos.length}/${beforePhotos.length}).`);
    }

    const photos = [
      ...beforePhotos.map((p) => ({ ...p, type: "BEFORE" })),
      ...afterPhotos.map((p) => ({ ...p, type: "AFTER" })),
    ];

    await conversation.external(async () => {
      const tgId = ctx.from.id;
      const master = await prisma.master.findUniqueOrThrow({ where: { telegramId: BigInt(tgId) } });
      const order = await prisma.order.findUniqueOrThrow({ where: { id: orderId } });

      if (order.masterId !== master.id || order.status !== "IN_PROGRESS") {
        await ctx.reply("Ця заявка вже не закріплена за вами.");
        return;
      }

      await prisma.$transaction([
        prisma.orderPhoto.createMany({
          data: photos.map((p) => ({
            orderId,
            fileId: p.fileId,
            type: p.type,
          })),
        }),
        prisma.order.update({
          where: { id: orderId },
          data: { status: "COMPLETED", completedAt: new Date() },
        }),
        prisma.master.update({
          where: { id: master.id },
          data: { completedCount: { increment: 1 } },
        }),
      ]);

      const updatedMaster = await prisma.master.findUniqueOrThrow({ where: { id: master.id } });
      await prisma.master.update({
        where: { id: master.id },
        data: { rating: calculateRating(updatedMaster.completedCount, updatedMaster.declinedCount) },
      });

      const updatedOrder = await prisma.order.findUniqueOrThrow({
        where: { id: orderId },
        include: { master: true },
      });

      if (updatedOrder.groupChatId && updatedOrder.groupMessageId) {
        try {
          await ctx.api.editMessageText(
            Number(updatedOrder.groupChatId),
            updatedOrder.groupMessageId,
            formatGroupMessage(updatedOrder),
            { parse_mode: "HTML" }
          );
        } catch {
          // ignore
        }
      }

      // Пересилаємо фото до/після тобі особисто, разом з підписом.
      if (process.env.TELEGRAM_CHAT_ID && photos.length > 0) {
        try {
          const media = photos.map((p, i) => ({
            type: "photo",
            media: p.fileId,
            caption:
              i === 0
                ? `📸 Заявка #${orderId} виконана — ${updatedOrder.master?.fullName ?? "майстер"} (${REGION_LABELS[updatedMaster.region]})\n🏙 ${updatedOrder.city}${updatedOrder.district ? ", " + updatedOrder.district : ""}\n👤 Клієнт: ${updatedOrder.clientName}`
                : undefined,
          }));
          await ctx.api.sendMediaGroup(process.env.TELEGRAM_CHAT_ID, media);
        } catch (e) {
          console.error("Не вдалось переслати фото адміну:", e);
        }
      }

      await ctx.reply(
        `Заявку #${orderId} позначено як виконану. Дякую! Ваш рейтинг: ${updatedMaster.rating.toFixed(2)}/5.`
      );
    });
  }

  bot.catch(async (err) => {
    console.error("Bot error:", err);
    // ТИМЧАСОВО для дебагу: показуємо текст помилки прямо в чат, де вона сталась,
    // щоб не шукати логи на хостингу. Прибрати цей блок після того, як розберемось.
    try {
      const message = err.error instanceof Error ? err.error.message : String(err.error);
      await err.ctx.reply(`⚠️ DEBUG: ${message}`);
    } catch {
      // якщо навіть це не вдалось надіслати — нічого не вдієш
    }
  });

  cachedBot = bot;
  return bot;
}
