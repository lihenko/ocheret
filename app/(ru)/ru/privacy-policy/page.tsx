import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Политика конфиденциальности | Очерет",
  alternates: {
    canonical: "/ru/privacy-policy",
    languages: { uk: "/privacy-policy", ru: "/ru/privacy-policy" },
  },
};

export default function Page() {
  return <LegalPage lang="ru" doc="privacy" />;
}