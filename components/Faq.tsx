import { ChevronDownIcon } from "@heroicons/react/24/outline";
import type { Lang } from "@/lib/i18n";

const text = {
  uk: {
    title: "Часті запитання",
    items: [
      ["Скільки це коштує?", "Залежить від роботи. Напишіть, що сталося, і я зорієнтую по ціні до візиту."],
      ["Куди ви приїжджаєте?", "Кам’янське: Лівий берег і Курилівка."],
      ["Хто купує матеріали?", "Можете купити самі за моїм списком. Якщо купую я, то крім вартості матеріалів оплачується мій час на закупівлю. Суму назву заздалегідь."],
      ["За які роботи ви не беретесь?", "За газ, нову проводку, щитки та заміну стояків: для них потрібен профільний фахівець."],
      ["Коли платити?", "Після того, як ви перевірите роботу."],
    ],
  },
  ru: {
    title: "Частые вопросы",
    items: [
      ["Сколько это стоит?", "Зависит от работы. Напишите, что случилось, и я сориентирую по цене до визита."],
      ["Куда вы приезжаете?", "Каменское: Левый берег и Куриловка."],
      ["Кто покупает материалы?", "Можете купить сами по моему списку. Если покупаю я, то кроме стоимости материалов оплачивается моё время на закупку. Сумму назову заранее."],
      ["За какие работы вы не берётесь?", "За газ, новую проводку, щитки и замену стояков: для них нужен профильный специалист."],
      ["Когда платить?", "После того, как вы проверите работу."],
    ],
  },
};

export default function Faq({ lang, items }: { lang: Lang; items?: string[][] }) {

  const t = text[lang];

  return (
    <section className="bg-white px-4 py-12 text-reed lg:py-20">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-3xl font-extrabold">{t.title}</h2>
        <div className="mt-6 divide-y divide-reed/15">
          {(items ?? t.items).map(([question, answer]) => (
            <details key={question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-bold hover:text-cattail [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDownIcon className="size-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="pb-5">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}