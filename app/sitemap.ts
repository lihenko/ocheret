import type { MetadataRoute } from "next";

const base = "https://ocheret.dp.ua";

const paths = [
  "",
  "/kamianske/electryk",
  "/kamianske/santehnik",
  "/kamianske/zbirka-mebliv",
  "/kamianske/ukladka-laminatu",
  "/kamianske/obshyvka-balkonu",
  "/kamianske/handyman",
  "/kamianske/zvaryuvalni-roboty",
  "/kamianske/remont-shesteren-3d-druk",
  "/privacy-policy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) => {
    const uk = `${base}${path}`;
    const ru = `${base}/ru${path}`;
    const alternates = { languages: { uk, ru } };

    return [
      { url: uk, alternates },
      { url: ru, alternates },
    ];
  });
}