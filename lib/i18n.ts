export type Lang = "uk" | "ru";

export const localize = (path: string, lang: Lang) =>
  lang === "uk" ? path : path === "/" ? "/ru" : `/ru${path}`;

export const header = {
  uk: {
    logo: "Чоловік на годину",
    order: "Залишити заявку",
    nav: [
      { href: "/kamianske/electryk", label: "Електрик" },
      { href: "/kamianske/santehnik", label: "Сантехнік" },
      { href: "/kamianske/zbirka-mebliv", label: "Збірка меблів" },
    ],
  },
  ru: {
    logo: "Муж на час",
    order: "Оставить заявку",
    nav: [
      { href: "/kamianske/electryk", label: "Электрик" },
      { href: "/kamianske/santehnik", label: "Сантехник" },
      { href: "/kamianske/zbirka-mebliv", label: "Сборка мебели" },
    ],
  },
};