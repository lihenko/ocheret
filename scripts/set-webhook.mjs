// Запуск: npm run set-webhook
// Реєструє webhook для бота (одного, обслуговує обидва міста).

import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

// Node.js сам по собі не підвантажує .env (на відміну від `next dev`/`next build`/
// `next start`, які роблять це під капотом) — тому читаємо його вручну тут.
function loadEnvFile() {
  const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
  const envPath = path.join(root, ".env");
  if (!existsSync(envPath)) return;

  const content = readFileSync(envPath, "utf-8");
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) continue;

    const key = trimmed.slice(0, eqIndex).trim();
    let value = trimmed.slice(eqIndex + 1).trim();
    // Прибираємо огортаючі лапки, якщо є ("value" або 'value')
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

loadEnvFile();

const token = process.env.TELEGRAM_BOT_TOKEN;
const publicUrl = process.env.PUBLIC_URL;

if (!token || !publicUrl) {
  console.error("Потрібні TELEGRAM_BOT_TOKEN та PUBLIC_URL у .env");
  process.exit(1);
}

const webhookUrl = `${publicUrl.replace(/\/$/, "")}/api/telegram/webhook`;

const res = await fetch(`https://api.telegram.org/bot${token}/setWebhook`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ url: webhookUrl, allowed_updates: ["message", "callback_query"] }),
});

const result = await res.json();
console.log(`Webhook (${webhookUrl}):`, result);
