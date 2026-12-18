import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { content, type Lang } from "../data/content";
import { extra } from "../data/extra";
import { articles, articleSlugs, readMins, type Slug } from "../data/articles";
import { site } from "../data/site";
import { pathFor } from "../data/seo";
import { dark, primary, Section, waLink } from "./ui";
import { UpIcon, WhatsAppIcon } from "./icons";

export function Floating({ lang }: { lang: Lang }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 500);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const x = extra[lang];
  const wa = "fixed bottom-5 start-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-110";
  return (
    <>
      {site.whatsapp
        ? <a className={wa} href={waLink(content[lang].wa)} target="_blank" rel="noopener" aria-label={x.whatsapp} title={x.whatsapp}><WhatsAppIcon /></a>
        : <Link className={wa} to={pathFor(lang, "contact")} aria-label={x.whatsapp} title={x.whatsapp}><WhatsAppIcon /></Link>}
      {show && (
        <button type="button" aria-label={content[lang].top} title={content[lang].top} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-5 end-5 z-50 grid h-14 w-14 place-items-center rounded-full border-2 border-brand bg-ink text-brand shadow-xl transition hover:bg-brand hover:text-ink">
          <UpIcon />
        </button>
      )}
    </>
  );
}

export function Finder({ lang }: { lang: Lang }) {
  const x = extra[lang], t = content[lang];
  const [pick, setPick] = useState<number | null>(null);
  const plan = pick === null ? null : t.plans[pick];
  return (
    <Section title={x.finderTitle}>
      <fieldset>
        <legend className="mb-4 font-head text-lg font-bold">{x.finderQ}</legend>
        <div className="grid gap-3 md:grid-cols-3">
          {x.finder.map((label, i) => (
            <button key={label} type="button" aria-pressed={pick === i} onClick={() => setPick(i)}
              className={`rounded-2xl border-2 p-5 text-start font-bold transition ${pick === i ? "border-ink bg-brand" : "border-sand-2 bg-white hover:border-brand"}`}>{label}</button>
          ))}
        </div>
      </fieldset>
      <div role="status" className="mt-6 min-h-24">
        {plan && (
          <div className="flex flex-wrap items-center gap-4">
            <p className="font-head text-xl font-bold">{x.suggest} {plan.name} ({plan.weeks} {plan.weeks > 10 ? t.weeksLong : t.weeks})</p>
            <Link to={`${pathFor(lang, "contact")}?plan=${plan.id}`} className={dark}>{t.join}</Link>
          </div>
        )}
      </div>
      <p className="text-sm text-stone">{x.finderNote}</p>
    </Section>
  );
}

export function Compare({ lang }: { lang: Lang }) {
  const x = extra[lang], t = content[lang];
  const rows = [[x.duration, ...t.plans.map((p) => `${p.weeks} ${p.weeks > 10 ? t.weeksLong : t.weeks}`)], ...x.rows];
  return (
    <Section title={x.compare}>
      <div className="overflow-x-auto rounded-3xl bg-white" tabIndex={0} role="region" aria-label={x.compare}>
        <table className="w-full min-w-[34rem] text-start">
          <thead className="bg-ink text-sand"><tr>{[x.feature, ...t.plans.map((p) => p.name)].map((h) => <th key={h} scope="col" className="p-4 text-start font-head">{h}</th>)}</tr></thead>
          <tbody>{rows.map(([h, ...c]) => <tr key={h} className="border-b border-sand-2"><th scope="row" className="p-4 text-start">{h}</th>{c.map((v, i) => <td key={i} className="p-4 text-stone">{v}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </Section>
  );
}

export function ArticleCards({ lang, title, skip, limit, h1 = false }: { lang: Lang; title: string; skip?: Slug; limit?: number; h1?: boolean }) {
  const H = h1 ? "h2" : "h3";
  const x = extra[lang];
  const list = articleSlugs.filter((s) => s !== skip).slice(0, limit);
  return (
    <Section title={title} tone="sand2" h1={h1}>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {list.map((s) => (
          <article key={s} className="flex flex-col rounded-3xl border-t-8 border-brand bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <p className="flex items-center justify-between text-sm font-bold text-stone">
              <span className="rounded-full bg-sand-2 px-3 py-1">{articles[lang][s].tag}</span>
              <span>{readMins(lang, s)} {x.read}</span>
            </p>
            <H className="mt-4 font-head text-xl font-bold leading-8">{articles[lang][s].title}</H>
            <p className="mb-5 mt-3 leading-7 text-stone">{articles[lang][s].intro}</p>
            <Link to={pathFor(lang, `articles/${s}`)} className={`${primary} mt-auto self-start`}>{x.readMore}<span className="sr-only">: {articles[lang][s].title}</span></Link>
          </article>
        ))}
      </div>
      {limit && <div className="mt-8"><Link to={pathFor(lang, "articles")} className={dark}>{x.all}</Link></div>}
    </Section>
  );
}
