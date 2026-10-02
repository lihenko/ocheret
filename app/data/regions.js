/**
 * Один бот (TELEGRAM_BOT_TOKEN) обслуговує обидва міста — різняться лише
 * групові чати, куди публікуються заявки.
 */
export function getGroupChatId(region) {
  const envName = region === "KAMYANSKE" ? "TELEGRAM_CHAT_KAMYANSKE" : "TELEGRAM_CHAT_DNIPRO";
  const value = process.env[envName];
  if (!value) throw new Error(`Не задано ${envName} у змінних середовища`);
  return value;
}

export const REGION_LABELS = {
  KAMYANSKE: "Кам'янське",
  DNIPRO: "Дніпро",
};

/**
 * Точне мапування значення поля <select name="service"> (OrderPage.jsx) на OrderType.
 * Значення взяті буквально з JSX — якщо додаси/зміниш опцію у формі, онови і тут.
 */
const SERVICE_TO_ORDER_TYPE = {
  "Електрик": "ELECTRICIAN",
  "Сантехнік": "PLUMBER",
  "Хендімен": "HANDYMAN",
  "Майстер з ремонту": "RENOVATION",
  "Встановлення вікон": "WINDOWS",
  "Майстер зі збірки меблів": "FURNITURE_ASSEMBLY",
  "Експерт з прибирання": "CLEANING",
};

export function mapServiceToOrderType(serviceRaw) {
  const match = SERVICE_TO_ORDER_TYPE[serviceRaw.trim()];
  if (!match) {
    // Значення з форми не збігається з жодною відомою опцією — швидше за все,
    // хтось додав нову опцію в JSX і забув оновити цей мапінг.
    throw new Error(`Невідоме значення service: "${serviceRaw}". Онови SERVICE_TO_ORDER_TYPE в regions.js`);
  }
  return match;
}

/**
 * Мапування city.name (з data/locations.js) на регіон Кам'янське/Дніпро.
 *
 * ⚠️ ЗАПОВНИ ЦЕ САМ під свій реальний список міст з data/locations.js —
 * тут лише орієнтовний старт з найочевиднішими назвами.
 */
const CITY_TO_REGION = {
  "камянське": "KAMYANSKE",
  "дніпро": "DNIPRO",
  "дніпропетровськ": "DNIPRO",
};

function normalizeCityKey(city) {
  // Прибираємо ВСІ варіанти апострофа (звичайний ', праву лапку ’, модифікаторний ʼ,
  // зворотний `) замість того щоб намагатись звести їх до одного виду —
  // так " Кам'янське" / "Камʼянське" / "Камянське" завжди дадуть однаковий ключ.
  return city.trim().toLowerCase().replace(/['’ʼ`]/g, "");
}

export function detectRegion(cityRaw) {
  const key = normalizeCityKey(cityRaw);
  const region = CITY_TO_REGION[key];

  if (region) return { region, matched: true };

  // Не знайдено в мапі — падаємо в Кам'янське (домашній регіон) з позначкою,
  // щоб заявка не загубилась, поки мапу не доповнили повним списком міст.
  return { region: "KAMYANSKE", matched: false };
}