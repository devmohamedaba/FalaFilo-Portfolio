import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { site } from "../data/site";
import { content, type Lang } from "../data/content";
import { pathFor } from "../data/seo";

export const btn = "inline-flex items-center justify-center rounded-full px-7 py-3 font-head font-bold transition duration-200 hover:-translate-y-0.5";
export const primary = `${btn} bg-brand text-ink hover:bg-brand-soft`;
export const dark = `${btn} bg-ink text-sand hover:bg-ink-2`;

export const waLink = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export function BookButton({ lang, className = primary }: { lang: Lang; className?: string }) {
  return <Link to={pathFor(lang, "contact")} className={className}>{content[lang].cta}</Link>;
}

export function Section({ title, children, tone = "sand", h1 = false }: { title: string; children: ReactNode; tone?: "sand" | "sand2" | "ink"; h1?: boolean }) {
  const bg = { sand: "bg-sand", sand2: "bg-sand-2", ink: "bg-ink text-sand" }[tone];
  const H = h1 ? "h1" : "h2";
  return (
    <section className={`${bg} py-16 md:py-24`}>
      <div className="mx-auto max-w-6xl px-5">
        <H className="mb-10 font-head text-3xl font-extrabold md:text-4xl">
          {title}
          <span aria-hidden="true" className="stripes mt-3 block h-2 w-24 rounded-full" />
        </H>
        {children}
      </div>
    </section>
  );
}

export function Photo({ lang, priority = false }: { lang: Lang; priority?: boolean }) {
  const t = content[lang];
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] bg-brand" />
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-ink-2">
        {site.photo ? (
          <img src={site.photo} srcSet={`${site.photoSmall} 480w, ${site.photo} 768w`} sizes="(min-width: 768px) 384px, 90vw" alt={t.photoAlt} width={768} height={960}
            {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })} decoding="async" className="h-full w-full object-cover object-top" />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-5 border-2 border-dashed border-brand/40 m-4 !h-[calc(100%-2rem)] rounded-3xl text-sand/80">
            <svg aria-hidden="true" viewBox="0 0 64 32" className="w-28 fill-brand"><rect x="2" y="9" width="6" height="14" rx="2"/><rect x="10" y="3" width="8" height="26" rx="2"/><rect x="18" y="14" width="28" height="4"/><rect x="46" y="3" width="8" height="26" rx="2"/><rect x="56" y="9" width="6" height="14" rx="2"/></svg>
            <p className="font-head font-bold">{t.photoSoon}</p>
          </div>
        )}
      </div>
    </div>
  );
}
