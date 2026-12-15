import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { manrope } from "@/lib/fonts";
import "../globals.css";
import Analytics from "@/components/Analytics";
import OrderForm from "@/components/OrderForm";

export const metadata: Metadata = {
  metadataBase: new URL("https://ocheret.dp.ua"),
  title: "Майстер на годину в Кам’янському: Лівий берег і Курилівка",
  description:
    "Дрібний ремонт, електрика, сантехніка та збірка меблів на Лівому березі й Курилівці. Напишіть, що сталося, або зателефонуйте.",
  openGraph: { type: "website", siteName: "Очерет", locale: "uk_UA" },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/", languages: { uk: "/", ru: "/ru" } },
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
  url: "https://ocheret.dp.ua",
  telephone: "+380981535726",
  areaServed: "Кам’янське: Лівий берег і Курилівка",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk" data-scroll-behavior="smooth" className={`${manrope.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <Header lang="uk" />
        {children}
        <OrderForm lang="uk"/>
        <Footer lang="uk" />
      </body>
      <Analytics />
    </html>
  );
}