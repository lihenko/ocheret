import { InlineKeyboard } from "grammy";
import { prisma } from "./prisma";
import { createDispatchBot } from "./bot";
import { detectRegion, mapServiceToOrderType, getGroupChatId } from "./regions";
import { formatGroupMessage } from "./format";

/**
 * Створює заявку в БД і публікує її у груповий чат майстрів відповідного регіону
 * (Кам'янське чи Дніпро — визначається з поля city).
 *
 * Викликати з route.js ПІСЛЯ успішної відправки email, обгорнувши в try/catch —
 * якщо диспетчер впаде, лід все одно не має загубитись (email + адмін-сповіщення
 * вже пішли раніше).
 *
 * @param {{ city: string, district?: string, name: string, phone: string, service: string, description: string }} input
 */
export async function publishOrder(input) {
  const { region, matched } = detectRegion(input.city);
  const orderType = mapServiceToOrderType(input.service);
  const groupChatId = getGroupChatId(region);

  console.log("DISPATCH DEBUG:", {
  region,
  groupChatId: String(groupChatId),
  city: input.city,
});

  const order = await prisma.order.create({
    data: {
      region,
      city: input.city,
      district: input.district || null,
      clientName: input.name,
      orderType,
      rawService: input.service,
      description: input.description,
      phone: input.phone,
    },
  });

  const bot = createDispatchBot();
  const keyboard = new InlineKeyboard().text("✅ Взяти в роботу", `take:${order.id}`);

  const sent = await bot.api.sendMessage(
    groupChatId,
    formatGroupMessage(order, { regionUnmatched: !matched }),
    { parse_mode: "HTML", reply_markup: keyboard }
  );

  await prisma.order.update({
    where: { id: order.id },
    data: { groupChatId: BigInt(groupChatId), groupMessageId: sent.message_id },
  });

  return { orderId: order.id, region, regionMatched: matched };
}
