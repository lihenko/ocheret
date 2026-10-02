require("dotenv").config();

const token = process.env.TELEGRAM_BOT_TOKEN;
const chatId = "-1004302127342";

async function main() {
  const response = await fetch(
    `https://api.telegram.org/bot${token}/sendMessage`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: "🧪 Тестове повідомлення з локального Ocheret",
      }),
    }
  );

  const result = await response.json();

  console.log("HTTP:", response.status);
  console.log("Telegram:", result);
}

main().catch(console.error);