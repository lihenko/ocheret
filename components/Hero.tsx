import Link from "next/link";
import {
  ArrowRightIcon,
  BoltIcon,
  MapPinIcon,
  PencilSquareIcon,
  PhoneIcon,
  WrenchIcon,
  WrenchScrewdriverIcon,
} from "@heroicons/react/24/outline";
import { localize, type Lang } from "@/lib/i18n";

const text = {
  uk: {
    area: "Лівий берег і Курилівка",
    title: "Чоловік на годину в Кам’янському",
    lead: "Мене звати Влад. Полагоджу розетку, заміню змішувач чи зберу меблі. Приїжджаю сам, без посередників.",
    order: "Залишити заявку",
    call: "Зателефонувати",
    jobsTitle: "Що зламалось?",
    jobs: ["Розетка, вимикач або люстра", "Змішувач, сифон або бачок", "Меблі, полиця або карниз"],
  },
  ru: {
    area: "Левый берег и Куриловка",
    title: "Муж на час в Каменском",
    lead: "Меня зовут Влад. Починю розетку, заменю смеситель или соберу мебель. Приезжаю сам, без посредников.",
    order: "Оставить заявку",
    call: "Позвонить",
    jobsTitle: "Что сломалось?",
    jobs: ["Розетка, выключатель или люстра", "Смеситель, сифон или бачок", "Мебель, полка или карниз"],
  },
};

const services = [
  { href: "/kamianske/electryk", Icon: BoltIcon },
  { href: "/kamianske/santehnik", Icon: WrenchIcon },
  { href: "/kamianske/zbirka-mebliv", Icon: WrenchScrewdriverIcon },
];

export default function Hero({ lang }: { lang: Lang }) {
  const t = text[lang];

  return (
    <section className="bg-paper text-reed">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:px-8 lg:py-24">
        <div>
          <p className="flex items-center gap-2 font-bold text-cattail">
            <MapPinIcon className="size-5" aria-hidden="true" />
            {t.area}
          </p>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight text-balance sm:text-5xl lg:text-6xl">
            {t.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg">{t.lead}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href={`${localize("/", lang)}#order`}
              className="flex items-center justify-center gap-2 rounded-full bg-straw px-7 py-4 font-bold transition-colors hover:bg-[#f7d27a]"
            >
              <PencilSquareIcon className="size-5" aria-hidden="true" />
              {t.order}
            </Link>
            <a
              href="tel:+380981535726"
              className="flex items-center justify-center gap-2 rounded-full border-2 border-reed px-7 py-4 font-bold transition-colors hover:bg-reed hover:text-paper"
            >
              <PhoneIcon className="size-5" aria-hidden="true" />
              {t.call}
            </a>
          </div>
        </div>

        <div className="rounded-3xl bg-reed p-4 text-paper sm:p-6">
          <h2 className="px-2 pb-3 text-2xl font-extrabold text-straw">{t.jobsTitle}</h2>
          <ul className="divide-y divide-white/15">
            {services.map(({ href, Icon }, i) => (
              <li key={href}>
                <Link
                  href={localize(href, lang)}
                  className="group flex items-center gap-4 rounded-xl px-2 py-5 hover:bg-white/10"
                >
                  <Icon className="size-7 shrink-0 text-straw" aria-hidden="true" />
                  <span className="flex-1 font-bold">{t.jobs[i]}</span>
                  <ArrowRightIcon className="size-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}