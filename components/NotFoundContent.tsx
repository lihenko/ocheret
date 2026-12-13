"use client";

import { useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { HomeIcon, PhoneIcon } from "@heroicons/react/24/outline";

const text = {
  uk: { title: "Тут тільки очерет", lead: "Такої сторінки немає, але з ремонтом я допоможу.", home: "На головну" },
  ru: { title: "Тут только камыш", lead: "Такой страницы нет, но с ремонтом я помогу.", home: "На главную" },
};

const subscribe = () => () => {};

export default function NotFoundContent() {
  const lang = useSyncExternalStore(
    subscribe,
    () => (/^\/ru(\/|$)/.test(window.location.pathname) ? "ru" : "uk"),
    () => "uk" as const,
  );
  const t = text[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <>
      <h1 className="mt-6 text-3xl font-extrabold">{t.title}</h1>
      <p className="mt-3">{t.lead}</p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link href={lang === "ru" ? "/ru" : "/"} className="flex items-center justify-center gap-2 rounded-full bg-straw px-7 py-4 font-bold text-reed transition-colors hover:bg-[#f7d27a]">
          <HomeIcon className="size-5" aria-hidden="true" />
          {t.home}
        </Link>
        <a href="tel:+380981535726" className="flex items-center justify-center gap-2 rounded-full border-2 border-paper px-7 py-4 font-bold transition-colors hover:bg-paper hover:text-reed">
          <PhoneIcon className="size-5" aria-hidden="true" />
          +38 098 153 57 26
        </a>
      </div>
    </>
  );
}