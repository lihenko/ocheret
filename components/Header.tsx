"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bars3Icon,
  BoltIcon,
  ChevronDownIcon,
  HomeModernIcon,
  PencilSquareIcon,
  PhoneIcon,
  Squares2X2Icon,
  WrenchIcon,
  WrenchScrewdriverIcon,
  XMarkIcon,
  HomeIcon,
  FireIcon,
  Cog6ToothIcon,
} from "@heroicons/react/24/outline";
import { header, localize, type Lang } from "@/lib/i18n";

const PHONE = "+380981535726";
const PHONE_LABEL = "+38 098 153 57 26";

const icons: Record<string, typeof BoltIcon> = {
  "/kamianske/electryk": BoltIcon,
  "/kamianske/santehnik": WrenchIcon,
  "/kamianske/zbirka-mebliv": WrenchScrewdriverIcon,
  "/kamianske/ukladka-laminatu": Squares2X2Icon,
  "/kamianske/obshyvka-balkonu": HomeModernIcon,
  "/kamianske/handyman": HomeIcon,
  "/kamianske/zvaryuvalni-roboty": FireIcon,
  "/kamianske/remont-shesteren-3d-druk": Cog6ToothIcon,
};

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-straw";

export default function Header({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false); // мобільне меню
  const [dd, setDd] = useState(false); // випадний список «Послуги»
  const ddRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const basePath = pathname.replace(/^\/ru(?=\/|$)/, "") || "/";
  const t = header[lang];
  const orderHref = `${localize("/", lang)}#order`;
  const servicesActive = t.nav.some((n) => n.href === basePath);

  const closeAll = () => {
    setOpen(false);
    setDd(false);
  };

  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (ddRef.current && !ddRef.current.contains(e.target as Node)) setDd(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);

  const renderGroups = (variant: "desktop" | "mobile") =>
    t.groups.map((group) => (
      <div key={group.title} className={variant === "desktop" ? "p-2" : "mt-3"}>
        <p
          className={`px-3 pb-1 text-sm font-bold ${
            variant === "desktop" ? "text-cattail" : "text-straw"
          }`}
        >
          {group.title}
        </p>
        <ul>
          {group.items.map(({ href, label }) => {
            const Icon = icons[href];
            const active = basePath === href;
            return (
              <li key={href}>
                <Link
                  href={localize(href, lang)}
                  onClick={closeAll}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${focus} ${
                    variant === "desktop"
                      ? `hover:bg-reed/10 ${active ? "bg-reed/10 font-bold" : ""}`
                      : `hover:bg-white/10 ${active ? "bg-paper font-bold text-reed" : ""}`
                  }`}
                >
                  {Icon && <Icon className="size-5 shrink-0" aria-hidden="true" />}
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    ));

  const langSwitch = (
    <div className="flex rounded-full border border-white/25 p-1 text-sm">
      {(["uk", "ru"] as const).map((l) => (
        <Link
          key={l}
          href={localize(basePath, l)}
          hrefLang={l}
          onClick={closeAll}
          aria-current={l === lang ? "true" : undefined}
          className={`rounded-full px-3 py-1 transition-colors ${focus} ${
            l === lang ? "bg-paper font-bold text-reed" : "hover:bg-white/10"
          }`}
        >
          {l === "uk" ? "Укр" : "Рус"}
        </Link>
      ))}
    </div>
  );

  return (
    <header
      onKeyDown={(e) => e.key === "Escape" && closeAll()}
      className="sticky top-0 z-50 bg-reed py-2 text-paper"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 lg:h-20 lg:px-8">
        <Link
          href={localize("/", lang)}
          onClick={closeAll}
          className={`mr-auto flex items-center gap-2 ${focus}`}
        >
          <Image src="/ocheret_logo_white.webp" alt="Очерет" width={75} height={75} />
          <span className="leading-tight">
            <span className="block text-xl font-extrabold">Очерет</span>
            <span className="block text-xs opacity-80">{t.logo}</span>
          </span>
        </Link>

        <div
          ref={ddRef}
          className="relative hidden lg:block"
          onMouseEnter={() => setDd(true)}
          onMouseLeave={() => setDd(false)}
        >
          <button
            type="button"
            onClick={() => setDd(!dd)}
            aria-expanded={dd}
            aria-controls="services-menu"
            className={`flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 font-bold transition-colors ${focus} ${
              servicesActive ? "bg-paper text-reed" : "hover:bg-white/10"
            }`}
          >
            {t.services}
            <ChevronDownIcon
              className={`size-4 transition-transform ${dd ? "rotate-180" : ""}`}
              aria-hidden="true"
            />
          </button>

          <div
            id="services-menu"
            className={`absolute left-0 top-full w-72 pt-2 ${dd ? "block" : "hidden"}`}
          >
            <div className="rounded-2xl bg-paper p-1 text-reed shadow-xl">
              {renderGroups("desktop")}
            </div>
          </div>
        </div>

        <div className="hidden lg:block">{langSwitch}</div>

        <a
          href={`tel:${PHONE}`}
          aria-label={PHONE_LABEL}
          className={`flex h-11 min-w-11 items-center justify-center gap-2 rounded-full font-bold whitespace-nowrap transition-colors hover:text-straw ${focus}`}
        >
          <PhoneIcon className="size-6 text-straw" aria-hidden="true" />
          <span className="hidden xl:inline">{PHONE_LABEL}</span>
        </a>

        <Link
          href={orderHref}
          className={`hidden items-center gap-2 rounded-full bg-straw px-5 py-3 text-sm font-bold whitespace-nowrap text-reed transition-colors hover:bg-[#f7d27a] xl:flex ${focus}`}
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
          className={`flex size-11 cursor-pointer items-center justify-center hover:text-straw lg:hidden ${focus}`}
        >
          {open ? <XMarkIcon className="size-7" /> : <Bars3Icon className="size-7" />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-white/15 px-4 pt-2 pb-5 lg:hidden"
        >
          <nav>{renderGroups("mobile")}</nav>
          <div className="my-4 flex items-center justify-between">
            <a href={`tel:${PHONE}`} className="font-bold">
              {PHONE_LABEL}
            </a>
            {langSwitch}
          </div>
          <Link
            href={orderHref}
            onClick={closeAll}
            className="flex items-center justify-center gap-2 rounded-full bg-straw py-3 font-bold text-reed transition-colors hover:bg-[#f7d27a]"
          >
            <PencilSquareIcon className="size-5" aria-hidden="true" />
            {t.order}
          </Link>
        </div>
      )}
    </header>
  );
}