import type { Metadata } from "next";
import NotFoundContent from "@/components/NotFoundContent";
import { manrope } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 | Очерет",
};

export default function GlobalNotFound() {
  return (
    <html lang="uk" className={`${manrope.variable} antialiased`}>
      <body className="flex min-h-dvh items-center justify-center bg-reed px-4 py-12 text-center font-sans text-paper">
        <main className="max-w-lg">
          <p
            aria-label="404"
            className="flex items-end justify-center gap-3 text-8xl font-extrabold text-straw sm:text-9xl"
          >
            4
            <svg viewBox="0 0 24 64" className="h-28 w-10 sm:h-36" aria-hidden="true">
              <path d="M12 2v60" className="stroke-straw" strokeWidth="3" strokeLinecap="round" />
              <rect x="5" y="10" width="14" height="32" rx="7" className="fill-cattail" />
              <path d="M12 62C11 50 8 43 2 39" fill="none" className="stroke-straw" strokeWidth="3" strokeLinecap="round" />
            </svg>
            4
          </p>
          <NotFoundContent />
        </main>
      </body>
    </html>
  );
}