import Image from "next/image";
import { CheckCircleIcon } from "@heroicons/react/24/outline";
import type { Lang } from "@/lib/i18n";

const text = {
  uk: {
    title: "Хто приїде",
    alt: "Влад, майстер з Кам’янського",
    body: "Мене звати Влад, живу в Кам’янському. За освітою інженер-механік. Заявки приймаю й виконую сам, тож ви знаєте, кого пускаєте в дім.",
    points: ["Без посередників і диспетчерів", "Орієнтовна ціна до візиту", "Берусь тільки за те, що зроблю якісно"],
  },
  ru: {
    title: "Кто приедет",
    alt: "Влад, мастер из Каменского",
    body: "Меня зовут Влад, живу в Каменском. По образованию инженер-механик. Заявки принимаю и выполняю сам, так что вы знаете, кого пускаете в дом.",
    points: ["Без посредников и диспетчеров", "Ориентировочная цена до визита", "Берусь только за то, что сделаю качественно"],
  },
};

export default function About({ lang }: { lang: Lang }) {
  const t = text[lang];

  return (
    <section className="bg-paper px-4 py-12 text-reed lg:px-8 lg:py-20">
      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-[2fr_3fr] md:items-center">
        <Image
          src="/vlad.webp"
          alt={t.alt}
          width={800}
          height={1067}
          sizes="(min-width: 768px) 40vw, 100vw"
          className="mx-auto aspect-[800/1067] w-full max-w-sm rounded-3xl object-cover"
        />
        <div>
          <h2 className="text-3xl font-extrabold">{t.title}</h2>
          <p className="mt-4 text-lg">{t.body}</p>
          <ul className="mt-6 space-y-3">
            {t.points.map((point) => (
              <li key={point} className="flex items-center gap-3 font-bold">
                <CheckCircleIcon className="size-6 shrink-0 text-cattail" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}