import { useEffect, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { content, type Lang } from "../data/content";
import { coach, site } from "../data/site";
import { pathFor } from "../data/seo";
import { Bmi, Faq, Gallery, Plans, Services, Steps } from "../components/blocks";
import { extra } from "../data/extra";
import { articles, dates, readMins, type Slug } from "../data/articles";
import { ArticleCards, Compare, Finder } from "../components/features";
import { CheckIcon } from "../components/icons";
import { BookButton, btn, Photo, primary, Section, waLink } from "../components/ui";

export function Home({ lang }: { lang: Lang }) {
  const t = content[lang];
  return (
    <>
      <section className="relative overflow-hidden bg-ink text-sand">
        <img src="/images/gym-floor.webp" alt="" width={850} height={850} decoding="async" className="absolute inset-0 h-full w-full object-cover opacity-15" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink to-transparent" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 md:grid-cols-[1.2fr_1fr] md:py-24">
          <div>
            <h1 className="font-head text-4xl font-extrabold leading-snug md:text-5xl md:leading-tight lg:text-[3.5rem]">
              {t.hero.h1a}<span className="block text-brand">{t.hero.h1b}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-9 text-sand/80">{t.hero.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <BookButton lang={lang} />
              <Link to={pathFor(lang, "programs")} className={`${btn} border-2 border-sand/30 hover:border-brand`}>{t.seePrograms}</Link>
            </div>
            <p className="mt-8 font-head font-bold">{coach[lang].name} <span className="block text-sm font-normal text-sand/70">{coach[lang].title}</span></p>
          </div>
          <Photo lang={lang} priority />
        </div>
        <ul className="relative mx-auto grid max-w-6xl gap-3 px-5 pb-10 sm:grid-cols-3">
          {extra[lang].badges.map((b) => <li key={b} className="flex items-center gap-3 rounded-2xl border border-sand/15 bg-ink-2/80 p-4 font-bold"><span className="text-brand"><CheckIcon /></span>{b}</li>)}
        </ul>
        <div aria-hidden="true" className="stripes relative h-4" />
      </section>
      <Services lang={lang} />
      <Plans lang={lang} />
      <Finder lang={lang} />
      <Steps lang={lang} />
      <Gallery lang={lang} />
      <ArticleCards lang={lang} title={extra[lang].latest} limit={3} />
      <section className="bg-brand py-14 text-center">
        <h2 className="mb-6 px-5 font-head text-3xl font-extrabold">{t.contactTitle}</h2>
        <BookButton lang={lang} className={`${btn} bg-ink text-sand`} />
      </section>
    </>
  );
}

export function About({ lang }: { lang: Lang }) {
  const t = content[lang];
  return (
    <>
      <Section title={t.aboutTitle} h1>
        <div className="grid items-center gap-12 md:grid-cols-[1.3fr_1fr]">
          <div className="space-y-5 text-lg leading-9">
            <p className="font-head font-bold">{coach[lang].title}</p>
            {t.about.map((p) => <p key={p} className="text-stone">{p}</p>)}
            <BookButton lang={lang} />
          </div>
          <Photo lang={lang} />
        </div>
      </Section>
      <Section title={t.valuesTitle} tone="sand2">
        <ul className="grid gap-5 md:grid-cols-3">
          {t.values.map(([h, p]) => <li key={h} className="rounded-3xl bg-white p-6"><h3 className="font-head text-lg font-bold">{h}</h3><p className="mt-2 text-stone">{p}</p></li>)}
        </ul>
      </Section>
      <Steps lang={lang} />
    </>
  );
}

export const Programs = ({ lang }: { lang: Lang }) => (<><Plans lang={lang} h1 /><Compare lang={lang} /><Finder lang={lang} /><Bmi lang={lang} /></>);
export const FaqPage = ({ lang }: { lang: Lang }) => <Faq lang={lang} h1 />;

export function Contact({ lang }: { lang: Lang }) {
  const t = content[lang], f = t.form;
  const [params] = useSearchParams();
  const [v, setV] = useState({ name: "", phone: "", goal: "", plan: "", msg: "" });
  const [err, setErr] = useState<Record<string, string>>({});
  const [status, setStatus] = useState("");
  useEffect(() => { const p = params.get("plan"); if (p) setV((s) => ({ ...s, plan: p })); }, [params]);
  const bind = (k: keyof typeof v) => ({ id: k, value: v[k], className: "field", "aria-invalid": !!err[k], "aria-describedby": err[k] ? `${k}-err` : undefined, onChange: (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value }) });
  const error = (k: string) => err[k] && <p id={`${k}-err`} className="mt-1 text-sm font-bold text-red-700">{err[k]}</p>;
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const x: Record<string, string> = {};
    if (v.name.trim().length < 2) x.name = f.errName;
    const digits = v.phone.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632)).replace(/\D/g, "");
    if (digits.length < 8 || digits.length > 15) x.phone = f.errPhone;
    if (!v.goal.trim()) x.goal = f.errGoal;
    setErr(x);
    if (Object.keys(x).length) return setStatus("");
    if (!site.whatsapp) return setStatus(f.noNumber);
    const plan = t.plans.find((p) => p.id === v.plan)?.name ?? f.any;
    const text = [t.wa, `${f.name}: ${v.name}`, `${f.phone}: ${v.phone}`, `${f.goal}: ${v.goal}`, `${f.plan}: ${plan}`, v.msg].filter(Boolean).join("\n");
    window.open(waLink(text), "_blank", "noopener");
    setStatus(f.ok);
  };
  const socials = Object.entries(site.social).filter(([, u]) => u);
  return (
    <Section title={t.contactTitle} h1>
      <div className="grid gap-10 md:grid-cols-[1.5fr_1fr]">
        <form onSubmit={submit} noValidate className="space-y-5 rounded-3xl bg-white p-6 md:p-8">
          <p className="text-stone">{t.contactLead}</p>
          <div><label htmlFor="name" className="font-bold">{f.name}</label><input {...bind("name")} autoComplete="name" />{error("name")}</div>
          <div><label htmlFor="phone" className="font-bold">{f.phone}</label><input {...bind("phone")} type="tel" dir="ltr" autoComplete="tel" />{error("phone")}</div>
          <div><label htmlFor="goal" className="font-bold">{f.goal}</label><input {...bind("goal")} />{error("goal")}</div>
          <div><label htmlFor="plan" className="font-bold">{f.plan}</label><select {...bind("plan")}><option value="">{f.any}</option>{t.plans.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
          <div><label htmlFor="msg" className="font-bold">{f.msg}</label><textarea {...bind("msg")} rows={4} /></div>
          <button className={primary}>{f.send}</button>
          <p role="status" className="font-bold">{status}</p>
          <p className="text-sm text-stone">{f.privacy}</p>
        </form>
        <aside className="space-y-4">
          <h2 className="font-head text-xl font-bold">{t.contactInfo}</h2>
          {site.whatsapp && <p>{extra[lang].phoneL}: <a className="font-bold underline" dir="ltr" href={waLink(t.wa)} target="_blank" rel="noopener">{site.phoneDisplay}</a></p>}
          {site.email && <p>{t.emailL}: <a className="underline" href={`mailto:${site.email}`}>{site.email}</a></p>}
          {site.location[lang] && <p>{t.locationL}: {site.location[lang]}</p>}
          {socials.length > 0 && <p>{t.followL}: {socials.map(([n, u]) => <a key={n} className="me-3 underline" href={u} rel="me noopener" target="_blank">{n}</a>)}</p>}
        </aside>
      </div>
    </Section>
  );
}

export function NotFound({ lang }: { lang: Lang }) {
  const t = content[lang];
  return <Section title={t.notFound} h1><Link to={pathFor(lang, "")} className={primary}>{t.back}</Link></Section>;
}

export const ArticlesPage = ({ lang }: { lang: Lang }) => <ArticleCards lang={lang} title={extra[lang].articles} h1 />;

export function ArticlePage({ lang, slug }: { lang: Lang; slug: Slug }) {
  const a = articles[lang][slug], x = extra[lang], t = content[lang];
  return (
    <>
      <Section title={a.title} h1>
        <article className="max-w-3xl space-y-8 text-lg leading-9">
          <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-bold text-stone">
            <span className="rounded-full bg-brand px-3 py-1 text-ink">{a.tag}</span>
            <span>{x.by} {coach[lang].name}</span>
            <time dateTime={dates[slug]}>{dates[slug]}</time>
            <span>{readMins(lang, slug)} {x.read}</span>
          </p>
          <p className="border-s-4 border-brand ps-5 font-bold">{a.intro}</p>
          {a.sections.map(([h, p]) => <section key={h}><h2 className="mb-2 font-head text-2xl font-bold">{h}</h2><p className="text-stone">{p}</p></section>)}
          <aside className="rounded-3xl bg-ink p-7 text-sand">
            <h2 className="font-head text-xl font-bold text-brand">{x.takeawaysTitle}</h2>
            <ul className="mt-4 space-y-3">{a.takeaways.map((k) => <li key={k} className="flex gap-3"><span className="text-brand"><CheckIcon /></span>{k}</li>)}</ul>
          </aside>
          <div className="rounded-3xl bg-brand p-7 text-ink">
            <h2 className="font-head text-2xl font-extrabold">{x.ctaTitle}</h2>
            <p className="mb-5 mt-2">{x.ctaBody}</p>
            <BookButton lang={lang} className={`${btn} bg-ink text-sand`} />
          </div>
          <p className="text-sm text-stone">{t.disclaimer}</p>
        </article>
      </Section>
      <ArticleCards lang={lang} title={x.related} skip={slug} limit={3} />
    </>
  );
}

export function Privacy({ lang }: { lang: Lang }) {
  return (
    <Section title={extra[lang].privacy} h1>
      <div className="max-w-3xl space-y-7">
        {extra[lang].privacyBody.map(([h, p]) => <div key={h}><h2 className="font-head text-xl font-bold">{h}</h2><p className="mt-2 leading-8 text-stone">{p}</p></div>)}
      </div>
    </Section>
  );
}
