import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Умови | Очерет",
  alternates: { canonical: "/terms", languages: { uk: "/terms", ru: "/ru/terms" } },
};

export default function Page() {
  return <LegalPage lang="uk" doc="terms" />;
}