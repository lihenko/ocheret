import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import OrderForm from "@/components/OrderForm";

export const metadata: Metadata = {
  title: "Условия | Очерет",
  alternates: { canonical: "/ru/terms", languages: { uk: "/terms", ru: "/ru/terms" } },
};

export default function Page() {
  return (
    <>
      <LegalPage lang="ru" doc="terms" />
    </>
  );
}