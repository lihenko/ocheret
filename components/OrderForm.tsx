"use client";

import { useState } from "react";
import { PaperAirplaneIcon } from "@heroicons/react/24/outline";
import type { Lang } from "@/lib/i18n";

const text = {
  uk: {
    title: "Залишити заявку",
    problem: "Що зламалось?",
    address: "Вулиця (необов’язково)",
    phone: "Ваш телефон",
    send: "Надіслати",
    sending: "Надсилаю…",
    done: "Дякую! Заявку отримано, я зв’яжуся з вами.",
    error: "Не вдалося надіслати. Перевірте номер або зателефонуйте: +38 098 153 57 26.",
  },
  ru: {
    title: "Оставить заявку",
    problem: "Что сломалось?",
    address: "Улица (необязательно)",
    phone: "Ваш телефон",
    send: "Отправить",
    sending: "Отправляю…",
    done: "Спасибо! Заявка получена, я свяжусь с вами.",
    error: "Не удалось отправить. Проверьте номер или позвоните: +38 098 153 57 26.",
  },
};

const field =
  "mt-1 w-full rounded-xl border border-reed/30 bg-white px-4 py-3 font-normal focus:outline-2 focus:outline-reed";

export default function OrderForm({ lang }: { lang: Lang }) {
  const t = text[lang];
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStatus("sending");
    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="order" className="scroll-mt-20 bg-paper px-4 py-12 text-reed lg:py-20">
      <div className="mx-auto max-w-xl">
        <h2 className="text-3xl font-extrabold">{t.title}</h2>

        {status === "done" ? (
          <p role="status" className="mt-6 text-lg font-bold">{t.done}</p>
        ) : (
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <label className="block font-bold">
              {t.problem}
              <textarea name="problem" rows={4} maxLength={1000} required className={field} />
            </label>
            <label className="block font-bold">
              {t.address}
              <input name="address" maxLength={200} autoComplete="street-address" className={field} />
            </label>
            <label className="block font-bold">
              {t.phone}
              <input name="phone" type="tel" maxLength={30} autoComplete="tel" required className={field} />
            </label>
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

            {status === "error" && (
              <p role="alert" className="font-bold text-red-700">{t.error}</p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-straw px-7 py-4 font-bold transition-colors hover:bg-[#f7d27a] disabled:cursor-wait disabled:opacity-60"
            >
              <PaperAirplaneIcon className="size-5" aria-hidden="true" />
              {status === "sending" ? t.sending : t.send}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}