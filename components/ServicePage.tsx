import Link from "next/link";
import Image from "next/image";
import { PencilSquareIcon, PhoneIcon, CheckIcon } from "@heroicons/react/24/outline";
import Steps from "@/components/Steps";
import Faq from "@/components/Faq";
import { header, localize, type Lang } from "@/lib/i18n";

type Props = {
  lang: Lang;
  title: string;
  intro?: string[];
  lead: string;
  jobsTitle: string;
  jobs: string[];
  note: string;
  path: string;
  problems: string[][];
  faq: string[][];
  prices?: string[][];
  gallery?: { src: string; alt: string }[];
};

export default function ServicePage({ lang, title, intro, lead, jobsTitle, jobs, note, path, problems, faq, prices, gallery }: Props) {
  return (
    <main>
      <section className="bg-reed px-4 py-12 text-paper lg:py-20">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-4xl font-extrabold text-balance sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg">{lead}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="#order" className="flex items-center justify-center gap-2 rounded-full bg-straw px-7 py-4 font-bold text-reed transition-colors hover:bg-[#f7d27a]">
              <PencilSquareIcon className="size-5" aria-hidden="true" />
              {lang === "uk" ? "Залишити заявку" : "Оставить заявку"}
            </Link>
            <a href="tel:+380981535726" className="flex items-center justify-center gap-2 rounded-full border-2 border-paper px-7 py-4 font-bold transition-colors hover:bg-paper hover:text-reed">
              <PhoneIcon className="size-5" aria-hidden="true" />
              +38 098 153 57 26
            </a>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-12 text-reed lg:py-20">
        <div className="mx-auto max-w-4xl">
          {intro && (
            <div className="mb-10 max-w-3xl space-y-4 text-lg">
              {intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          )}
          <h2 className="text-3xl font-extrabold">{jobsTitle}</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {jobs.map((job) => (
              <li key={job} className="flex items-start gap-3">
                <CheckIcon className="size-6 shrink-0 text-cattail" aria-hidden="true" />
                {job}
              </li>
            ))}
          </ul>
          <p className="mt-8 border-l-4 border-straw pl-4">{note}</p>
        </div>
      </section>
      {prices && prices.length > 0 && (
        <section className="bg-paper px-4 py-12 text-reed lg:py-20">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-extrabold">{lang === "uk" ? "Ціни" : "Цены"}</h2>
            <ul className="mt-8 divide-y divide-reed/15 rounded-2xl border border-reed/15 bg-white">
              {prices.map(([name, price]) => (
                <li key={name} className="flex items-baseline justify-between gap-4 px-5 py-4">
                  <span>{name}</span>
                  <span className="shrink-0 font-bold">{price}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm opacity-80">
              {lang === "uk"
                ? "Ціни орієнтовні. Остаточну суму називаю до початку роботи."
                : "Цены ориентировочные. Окончательную сумму называю до начала работы."}
            </p>
          </div>
        </section>
      )}

      {gallery && gallery.length > 0 && (
        <section className="bg-white px-4 py-12 text-reed lg:py-20">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-extrabold">{lang === "uk" ? "Галерея" : "Галерея"}</h2>
            <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
              {gallery.map(({ src, alt }) => (
                <li key={src} className="relative aspect-4/3 overflow-hidden rounded-2xl">
                  <Image
                    src={src}
                    alt={alt}
                    fill
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className="object-cover"
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <section className="bg-paper px-4 py-12 text-reed lg:py-20">
        <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-extrabold">{lang === "uk" ? "З чим звертаються" : "С чем обращаются"}</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {problems.map(([name, text]) => (
                <article key={name} className="rounded-2xl border border-reed/15 bg-white p-5">
                <h3 className="font-extrabold">{name}</h3>
                <p className="mt-2">{text}</p>
                </article>
            ))}
            </div>
        </div>
        </section>

        <Steps lang={lang} />
        <Faq lang={lang} items={faq} />

        <nav className="bg-paper px-4 py-8 text-reed">
        <div className="mx-auto flex max-w-4xl flex-wrap gap-4">
            <span>{lang === "uk" ? "Інші послуги:" : "Другие услуги:"}</span>
            {header[lang].nav.filter((n) => n.href !== path).map((n) => (
            <Link key={n.href} href={localize(n.href, lang)} className="font-bold underline">{n.label}</Link>
            ))}
        </div>
        </nav>
    </main>
  );
}