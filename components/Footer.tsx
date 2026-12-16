import Link from "next/link";
import {
  ChatBubbleLeftRightIcon,
  MapPinIcon,
  PaperAirplaneIcon,
  PencilSquareIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";
import { header, localize, type Lang } from "@/lib/i18n";

const text = {
  uk: {
    about: "Дрібний ремонт і допомога по дому.\nМене звати Влад, живу в Кам’янському.",
    services: "Послуги",
    contacts: "Контакти",
    area: "Кам’янське: Лівий берег і Курилівка",
    privacy: "Політика конфіденційності",
    terms: "Умови",
  },
  ru: {
    about: "Мелкий ремонт и помощь по дому.\nМеня зовут Влад, живу в Каменском.",
    services: "Услуги",
    contacts: "Контакты",
    area: "Каменское: Левый берег и Куриловка",
    privacy: "Политика конфиденциальности",
    terms: "Условия",
  },
};

const link = "inline-block py-1.5 hover:underline";
const contactLink =
  "flex items-center gap-2 py-1.5 font-bold transition-colors hover:text-straw";

async function Copyright() {
  "use cache";
  return <p className="text-center lg:text-left">© {new Date().getFullYear()} Очерет</p>;
}

export default function Footer({ lang }: { lang: Lang }) {
  const t = text[lang];
  const h = header[lang];

  return (
    <footer className="mt-auto bg-reed text-paper">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-[1fr_1.6fr_1fr] lg:px-8">
        <div>
          <p className="text-xl font-extrabold">Очерет</p>
          <p className="mt-2 max-w-xs whitespace-pre-line text-sm opacity-80">{t.about}</p>
        </div>

        <nav aria-label={t.services}>
          <h2 className="mb-2 font-bold text-straw">{t.services}</h2>
          <ul className="columns-2 gap-x-6">
            {h.nav.map(({ href, label }) => (
              <li key={href} className="break-inside-avoid">
                <Link href={localize(href, lang)} className={link}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-2 font-bold text-straw">{t.contacts}</h2>

          <a href="tel:+380981535726" className={contactLink}>
            <PhoneIcon className="size-5" aria-hidden="true" />
            +38 098 153 57 26
          </a>
          <a
            href="https://t.me/+380981535726"
            target="_blank"
            rel="noopener noreferrer"
            className={contactLink}
          >
            <PaperAirplaneIcon className="size-5" aria-hidden="true" />
            Telegram
          </a>
          <a
            href="https://wa.me/380981535726"
            target="_blank"
            rel="noopener noreferrer"
            className={contactLink}
          >
            <ChatBubbleLeftRightIcon className="size-5" aria-hidden="true" />
            WhatsApp
          </a>
          <p className="flex items-center gap-2 py-1.5">
            <MapPinIcon className="size-5 shrink-0" aria-hidden="true" />
            {t.area}
          </p>

          <Link
            href={`${localize("/", lang)}#order`}
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-straw px-5 py-3 font-bold text-reed transition-colors hover:bg-[#f7d27a]"
          >
            <PencilSquareIcon className="size-5" aria-hidden="true" />
            {h.order}
          </Link>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-y-1 px-4 py-4 text-sm opacity-80 lg:px-8">
          <div className="flex w-full justify-center gap-3 lg:order-2 lg:w-1/2 lg:justify-end">
            <Link href={localize("/privacy-policy", lang)} className="hover:underline">
              {t.privacy}
            </Link>
            <Link href={localize("/terms", lang)} className="hover:underline">
              {t.terms}
            </Link>
          </div>
          <div className="flex w-full justify-center lg:order-1 lg:w-1/2 lg:justify-start">
            <Copyright />
          </div>
        </div>
      </div>
    </footer>
  );
}