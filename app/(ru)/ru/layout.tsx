import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { manrope } from "@/lib/fonts";
import "../../globals.css";
import Analytics from "@/components/Analytics";
import OrderForm from "@/components/OrderForm";

export const metadata: Metadata = {
  metadataBase: new URL("https://ocheret.dp.ua"),
  title: "Муж на час в Каменском: Левый берег и Куриловка",
  description:
    "Мелкий ремонт, электрика, сантехника и сборка мебели на Левом берегу и Куриловке. Опишите задачу или позвоните.",
  openGraph: { type: "website", siteName: "Очерет", locale: "ru_UA" },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/ru", languages: { uk: "/", ru: "/ru" } },
  verification: {
    google: "2YihlYbouhjdUSllMbdxcygnJCeQsEfXNqx3XFOlzpQ",
  },
  robots: {
    index: true,
    follow: true
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "Очерет",
  url: "https://ocheret.dp.ua/ru",
  telephone: "+380981535726",
  areaServed: "Каменское: Левый берег и Куриловка",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" data-scroll-behavior="smooth" className={`${manrope.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <Header lang="ru" />
        {children}
        <OrderForm lang="ru"/>
        <Footer lang="ru" />
      </body>
      <Analytics />
    </html>
  );
}