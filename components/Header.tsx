"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bars3Icon,
  BoltIcon,
  PencilSquareIcon,
  PhoneIcon,
  WrenchIcon,
  WrenchScrewdriverIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { header, localize, type Lang } from "@/lib/i18n";

const PHONE = "+380981535726";
const PHONE_LABEL = "+38 098 153 57 26";

const icons: Record<string, typeof BoltIcon> = {
  "/kamianske/electryk": BoltIcon,
  "/kamianske/santehnik": WrenchIcon,
  "/kamianske/zbirka-mebliv": WrenchScrewdriverIcon,
};

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-straw";

export default function Header({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const basePath = pathname.replace(/^\/ru(?=\/|$)/, "") || "/";
  const t = header[lang];
  const close = () => setOpen(false);
  const orderHref = `${localize("/", lang)}#order`;

  const links = t.nav.map(({ href, label }) => {
    const Icon = icons[href];
    const active = basePath === href;
    return (
      <Link
        key={href}
        href={localize(href, lang)}
        onClick={close}
        aria-current={active ? "page" : undefined}
        className={`flex items-center gap-2 rounded-full px-3 py-3 lg:py-2 ${focus} ${
          active ? "bg-paper font-bold text-reed" : "hover:bg-white/10"
        }`}
      >
        {Icon && <Icon className="size-5 shrink-0" aria-hidden="true" />}
        {label}
      </Link>
    );
  });

  const langSwitch = (
    <div className="flex rounded-full border border-white/25 p-1 text-sm">
      {(["uk", "ru"] as const).map((l) => (
        <Link
          key={l}
          href={localize(basePath, l)}
          hrefLang={l}
          onClick={close}
          aria-current={l === lang ? "true" : undefined}
          className={`rounded-full px-3 py-1 ${focus} ${
            l === lang ? "bg-paper font-bold text-reed" : ""
          }`}
        >
          {l === "uk" ? "Укр" : "Рус"}
        </Link>
      ))}
    </div>
  );

  return (
    <header
      onKeyDown={(e) => e.key === "Escape" && close()}
      className="sticky top-0 z-50 bg-reed text-paper"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 lg:h-20 lg:px-8">
        <Link
          href={localize("/", lang)}
          onClick={close}
          className={`mr-auto flex items-center gap-2 ${focus}`}
        >
          <svg viewBox="0 0 24 32" className="h-9 w-7" aria-hidden="true">
            <path d="M12 2v29" className="stroke-straw" strokeWidth="2" strokeLinecap="round" />
            <rect x="8" y="6" width="8" height="15" rx="4" className="fill-cattail" />
            <path d="M12 31C11 23 7 19 2 17" fill="none" className="stroke-straw" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="leading-tight">
            <span className="block text-xl font-extrabold">Очерет</span>
            <span className="block text-xs opacity-80">{t.logo}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 text-sm lg:flex">{links}</nav>
        <div className="hidden lg:block">{langSwitch}</div>

        <a
          href={`tel:${PHONE}`}
          aria-label={PHONE_LABEL}
          className={`flex h-11 min-w-11 items-center justify-center gap-2 rounded-full font-bold whitespace-nowrap ${focus}`}
        >
          <PhoneIcon className="size-6 text-straw" aria-hidden="true" />
          <span className="hidden xl:inline">{PHONE_LABEL}</span>
        </a>

        <Link
          href={orderHref}
          className={`hidden items-center gap-2 rounded-full bg-straw px-5 py-3 text-sm font-bold whitespace-nowrap text-reed xl:flex ${focus}`}
        >
          <PencilSquareIcon className="size-5" aria-hidden="true" />
          {t.order}
        </Link>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={lang === "uk" ? "Меню" : "Меню сайта"}
          className={`flex size-11 items-center justify-center lg:hidden ${focus}`}
        >
          {open ? <XMarkIcon className="size-7" /> : <Bars3Icon className="size-7" />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-white/15 px-4 pt-2 pb-5 lg:hidden">
          <nav className="flex flex-col gap-1">{links}</nav>
          <div className="my-4 flex items-center justify-between">
            <a href={`tel:${PHONE}`} className="font-bold">{PHONE_LABEL}</a>
            {langSwitch}
          </div>
          <Link
            href={orderHref}
            onClick={close}
            className="flex items-center justify-center gap-2 rounded-full bg-straw py-3 font-bold text-reed"
          >
            <PencilSquareIcon className="size-5" aria-hidden="true" />
            {t.order}
          </Link>
        </div>
      )}
    </header>
  );
}