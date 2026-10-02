export const ORDER_TYPE_LABELS = {
  ELECTRICIAN: "⚡ Електрик",
  PLUMBER: "🚰 Сантехнік",
  HANDYMAN: "🛠 Хендімен",
  RENOVATION: "🔨 Майстер з ремонту",
  WINDOWS: "🪟 Встановлення вікон",
  FURNITURE_ASSEMBLY: "🪑 Майстер зі збірки меблів",
  CLEANING: "🧹 Експерт з прибирання",
};

export const MAX_ACTIVE_ORDERS_PER_MASTER = 5;

/** Повідомлення в груповому каналі — БЕЗ телефону. */
export function formatGroupMessage(order, opts) {
  const lines = [
    `🆕 <b>Нова заявка #${order.id}</b>`,
    opts?.regionUnmatched ? `⚠️ Місто не розпізнано автоматично, перевір вручну!` : null,
    `🏙 Місто: ${escapeHtml(order.city)}`,
    order.district ? `📍 Район: ${escapeHtml(order.district)}` : null,
    `👤 Клієнт: ${escapeHtml(order.clientName)}`,
    `🔧 Тип: ${ORDER_TYPE_LABELS[order.orderType]}`,
    `📝 Опис: ${escapeHtml(order.description)}`,
    `☎️ Телефон: приховано до взяття в роботу`,
  ];

  if (order.declineCount > 0) {
    lines.push(`⚠️ Відмов по цій заявці: ${order.declineCount}`);
  }

  if (order.status === "IN_PROGRESS") {
    lines.push(`\n✅ В роботі: ${escapeHtml(order.master?.fullName ?? "майстер")}`);
  } else if (order.status === "COMPLETED") {
    lines.push(`\n✅ <b>Виконано</b>`);
  }

  return lines.filter(Boolean).join("\n");
}

/** Приватне повідомлення майстру, коли він бере заявку в роботу — З телефоном. */
export function formatPrivateOrderMessage(order) {
  const lines = [
    `📋 <b>Заявка #${order.id}</b> — в роботі`,
    `🏙 Місто: ${escapeHtml(order.city)}`,
    order.district ? `📍 Район: ${escapeHtml(order.district)}` : null,
    `👤 Клієнт: ${escapeHtml(order.clientName)}`,
    `🔧 Тип: ${ORDER_TYPE_LABELS[order.orderType]}`,
    `📝 Опис: ${escapeHtml(order.description)}`,
    `☎️ Телефон: <b>${escapeHtml(order.phone)}</b>`,
  ];
  return lines.filter(Boolean).join("\n");
}

export function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/**
 * Рейтинг = частка виконаних заявок серед (виконані + відмови), у шкалі 0..5.
 * Новий майстер без історії отримує рейтинг 0 (ще не оцінений), а не 5 —
 * щоб не завищувати довіру до тих, хто ще нічого не виконав.
 */
export function calculateRating(completedCount, declinedCount) {
  const total = completedCount + declinedCount;
  if (total === 0) return 0;
  return Math.round((completedCount / total) * 5 * 100) / 100;
}
