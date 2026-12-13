import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Політика конфіденційності | Очерет",
  alternates: { canonical: "/privacy-policy" },
  languages: { uk: "/privacy-policy", ru: "/ru/privacy-policy" },
};

export default function Page() {
  return <LegalPage lang="uk" doc="privacy" />;
}