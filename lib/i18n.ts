export type Lang = "uk" | "ru";

export const localize = (path: string, lang: Lang) =>
  lang === "uk" ? path : path === "/" ? "/ru" : `/ru${path}`;

type Item = { href: string; label: string };
type Group = { title: string; items: Item[] };

const groups: Record<Lang, Group[]> = {
  uk: [
    {
      title: "Дрібний ремонт",
      items: [
        { href: "/kamianske/handyman", label: "Хендімен" },
        { href: "/kamianske/electryk", label: "Електрик" },
        { href: "/kamianske/santehnik", label: "Сантехнік" },
        { href: "/kamianske/zbirka-mebliv", label: "Збірка меблів" },
      ],
    },
    {
      title: "Оздоблення",
      items: [
        { href: "/kamianske/ukladka-laminatu", label: "Укладка ламінату" },
        { href: "/kamianske/obshyvka-balkonu", label: "Обшивка балкону" },
      ],
    },
    {
      title: "Метал і 3D-друк",
      items: [
        { href: "/kamianske/zvaryuvalni-roboty", label: "Зварювальні роботи" },
        { href: "/kamianske/remont-shesteren-3d-druk", label: "Шестерні 3D-друком" },
      ],
    },
  ],
  ru: [
    {
      title: "Мелкий ремонт",
      items: [
        { href: "/kamianske/handyman", label: "Хендимен" },
        { href: "/kamianske/electryk", label: "Электрик" },
        { href: "/kamianske/santehnik", label: "Сантехник" },
        { href: "/kamianske/zbirka-mebliv", label: "Сборка мебели" },
      ],
    },
    {
      title: "Отделка",
      items: [
        { href: "/kamianske/ukladka-laminatu", label: "Укладка ламината" },
        { href: "/kamianske/obshyvka-balkonu", label: "Обшивка балкона" },
      ],
    },
    {
      title: "Металл и 3D-печать",
      items: [
        { href: "/kamianske/zvaryuvalni-roboty", label: "Сварочные работы" },
        { href: "/kamianske/remont-shesteren-3d-druk", label: "Шестерни 3D-печатью" },
      ],
    },
  ],
};

export const header = {
  uk: {
    logo: "Майстер на годину",
    order: "Залишити заявку",
    services: "Послуги",
    groups: groups.uk,
    nav: groups.uk.flatMap((g) => g.items),
  },
  ru: {
    logo: "Муж на час",
    order: "Оставить заявку",
    services: "Услуги",
    groups: groups.ru,
    nav: groups.ru.flatMap((g) => g.items),
  },
};