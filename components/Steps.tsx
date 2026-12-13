import type { Lang } from "@/lib/i18n";

const text = {
  uk: {
    title: "Як це працює",
    steps: [
      ["Ви пишете або дзвоните", "Опишіть, що зламалось, і назвіть вулицю."],
      ["Домовляємось про час і ціну", "Уточню деталі й зорієнтую по вартості до візиту."],
      ["Приїжджаю й роблю", "Оплата після того, як ви перевірите роботу."],
    ],
  },
  ru: {
    title: "Как это работает",
    steps: [
      ["Вы пишете или звоните", "Опишите, что сломалось, и назовите улицу."],
      ["Договариваемся о времени и цене", "Уточню детали и сориентирую по стоимости до визита."],
      ["Приезжаю и делаю", "Оплата после того, как вы проверите работу."],
    ],
  },
};

export default function Steps({ lang }: { lang: Lang }) {
  const t = text[lang];

  return (
    <section className="bg-reed px-4 py-12 text-paper lg:px-8 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-extrabold">{t.title}</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {t.steps.map(([title, body], i) => (
            <li key={title} className="border-t-2 border-straw pt-5">
              <span className="text-4xl font-extrabold text-straw" aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="mt-3 text-xl font-bold">{title}</h3>
              <p className="mt-2 opacity-85">{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}