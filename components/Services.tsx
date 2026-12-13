import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { header, localize, type Lang } from "@/lib/i18n";

// ціни «від» у гривнях; null = за домовленістю
const services: {
  href: string;
  price: number | null;
  uk: string[];
  ru: string[];
}[] = [
  {
    href: "/kamianske/electryk",
    price: 400,
    uk: ["Розетки та вимикачі", "Люстри й світильники", "Заміна автоматів"],
    ru: ["Розетки и выключатели", "Люстры и светильники", "Замена автоматов"],
  },
  {
    href: "/kamianske/santehnik",
    price: 500,
    uk: ["Змішувачі та сифони", "Ремонт бачка унітаза", "Дрібні протікання"],
    ru: ["Смесители и сифоны", "Ремонт бачка унитаза", "Мелкие протечки"],
  },
  {
    href: "/kamianske/zbirka-mebliv",
    price: 400,
    uk: ["Збірка нових меблів", "Ремонт петель і ящиків", "Полиці та карнизи"],
    ru: ["Сборка новой мебели", "Ремонт петель и ящиков", "Полки и карнизы"],
  },
];

const text = {
  uk: { title: "Послуги та ціни", from: "від", deal: "за домовленістю", more: "Детальніше" },
  ru: { title: "Услуги и цены", from: "от", deal: "по договорённости", more: "Подробнее" },
};

export default function Services({ lang }: { lang: Lang }) {
  const t = text[lang];

  return (
    <section className="bg-white px-4 py-12 text-reed lg:px-8 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-extrabold">{t.title}</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {services.map((s) => {
            const name = header[lang].nav.find((n) => n.href === s.href)!.label;
            return (
              <article key={s.href} className="flex flex-col rounded-3xl border border-reed/15 bg-paper p-6">
                <h3 className="text-xl font-extrabold">{name}</h3>
                <p className="mt-1 font-bold text-cattail">
                  {s.price ? `${t.from} ${s.price} грн` : t.deal}
                </p>
                <ul className="mt-4 flex-1 list-disc space-y-2 pl-5">
                  {s[lang].map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link
                  href={localize(s.href, lang)}
                  aria-label={`${t.more}: ${name}`}
                  className="mt-6 inline-flex items-center gap-2 font-bold hover:text-cattail"
                >
                  {t.more}
                  <ArrowRightIcon className="size-5" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}