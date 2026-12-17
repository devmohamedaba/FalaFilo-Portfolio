import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { content, type Lang } from "../data/content";
import { pathFor } from "../data/seo";
import { dark, primary, Section } from "./ui";

export function Services({ lang }: { lang: Lang }) {
  const t = content[lang];
  return (
    <Section title={t.servicesTitle}>
      <ul className="grid gap-x-10 gap-y-8 md:grid-cols-2">
        {t.services.map(([h, p]) => (
          <li key={h} className="border-s-4 border-brand ps-5">
            <h3 className="font-head text-xl font-bold">{h}</h3>
            <p className="mt-2 leading-8 text-stone">{p}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Steps({ lang }: { lang: Lang }) {
  const t = content[lang];
  return (
    <Section title={t.stepsTitle} tone="ink">
      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {t.steps.map(([h, p], i) => (
          <li key={h} className="rounded-3xl bg-ink-2 p-6">
            <span aria-hidden="true" className="grid h-12 w-12 place-items-center rounded-full border-4 border-brand font-head text-lg font-extrabold text-brand">{i + 1}</span>
            <h3 className="mt-5 font-head text-lg font-bold">{h}</h3>
            <p className="mt-2 leading-7 text-sand/75">{p}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Plans({ lang, h1 = false }: { lang: Lang; h1?: boolean }) {
  const t = content[lang];
  const H = h1 ? "h2" : "h3";
  return (
    <Section title={t.plansTitle} tone="sand2" h1={h1}>
      <div className="grid gap-6 lg:grid-cols-3">
        {t.plans.map((p, i) => (
          <article key={p.id} className={`flex flex-col rounded-3xl p-7 ${i === 2 ? "bg-ink text-sand" : "bg-white"}`}>
            <p className="font-head"><span className={`text-6xl font-extrabold ${i === 2 ? "text-brand" : ""}`}>{p.weeks}</span> <span className="font-bold">{p.weeks > 10 ? t.weeksLong : t.weeks}</span></p>
            <div aria-hidden="true" className="mt-3 flex gap-1">
              {Array.from({ length: 12 }, (_, w) => <span key={w} className={`h-2 flex-1 rounded-full ${w < p.weeks ? "bg-brand" : "bg-stone/20"}`} />)}
            </div>
            <H className="mt-6 font-head text-2xl font-bold">{p.name}</H>
            <p className="mt-1 opacity-80">{p.desc}</p>
            <ul className="my-6 space-y-3">
              {p.items.map((x) => <li key={x} className="flex gap-3"><span aria-hidden="true" className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-brand-deep" />{x}</li>)}
            </ul>
            <p className="mb-4 mt-auto font-head font-bold">{t.price}</p>
            <Link to={`${pathFor(lang, "contact")}?plan=${p.id}`} className={i === 2 ? primary : dark}>{t.join}<span className="sr-only"> - {p.name}</span></Link>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function Gallery({ lang }: { lang: Lang }) {
  const t = content[lang];
  const imgs: [string, number, number][] = [["gym-floor", 850, 850], ["dumbbells", 800, 1422], ["equipment", 740, 494]];
  return (
    <Section title={t.galleryTitle}>
      <div className="grid gap-4 sm:grid-cols-3">
        {imgs.map(([n, w, h], i) => <img key={n} src={`/images/${n}.webp`} width={w} height={h} loading="lazy" alt={t.gallery[i]} className="h-72 w-full rounded-3xl object-cover md:h-96" />)}
      </div>
    </Section>
  );
}

export function Bmi({ lang }: { lang: Lang }) {
  const t = content[lang].bmi;
  const [w, setW] = useState(""), [h, setH] = useState("");
  const [out, setOut] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const kg = Number(w), cm = Number(h);
    if (!(kg >= 30 && kg <= 300 && cm >= 120 && cm <= 230)) return setOut(t.err);
    const v = Math.round((kg / (cm / 100) ** 2) * 10) / 10;
    setOut(`${t.result}: ${v} — ${t.cats[v < 18.5 ? 0 : v < 25 ? 1 : v < 30 ? 2 : 3]}`);
  };
  return (
    <Section title={t.title} tone="sand2">
      <form onSubmit={submit} noValidate className="grid max-w-2xl gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <label className="font-bold">{t.weight}<input className="field" type="number" inputMode="decimal" value={w} onChange={(e) => setW(e.target.value)} /></label>
        <label className="font-bold">{t.height}<input className="field" type="number" inputMode="decimal" value={h} onChange={(e) => setH(e.target.value)} /></label>
        <button className={dark}>{t.calc}</button>
      </form>
      <p role="status" className="mt-5 min-h-7 font-head text-xl font-bold">{out}</p>
      <p className="max-w-2xl text-sm text-stone">{t.note}</p>
    </Section>
  );
}

export function Faq({ lang, h1 = false }: { lang: Lang; h1?: boolean }) {
  const t = content[lang];
  return (
    <Section title={t.faqTitle} h1={h1}>
      <div className="max-w-3xl space-y-3">
        {t.faq.map(([q, a]) => (
          <details key={q} className="rounded-2xl bg-white p-5">
            <summary className="cursor-pointer font-head font-bold">{q}</summary>
            <p className="mt-3 leading-8 text-stone">{a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
