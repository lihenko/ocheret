import { webhookCallback } from "grammy";
import { createDispatchBot } from "../../../data/bot";
import { prisma } from "../../../data/prisma";

const handler = webhookCallback(createDispatchBot(), "std/http");

export async function POST(req) {
  try {
    return await handler(req);
  } catch (e) {
    const message = e instanceof Error ? `${e.message}\n${e.stack}` : String(e);
    console.error("WEBHOOK ROUTE ERROR:", message);
    try {
      await prisma.botSession.upsert({
        where: { key: "debug:last_webhook_error" },
        create: { key: "debug:last_webhook_error", value: `${new Date().toISOString()}\n${message}` },
        update: { value: `${new Date().toISOString()}\n${message}` },
      });
    } catch {
      // якщо навіть запис у БД не вдався — нічого не вдієш
    }
    return new Response("Internal Server Error", { status: 500 });
  }
}
