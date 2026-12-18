import { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { content, type Lang } from "./data/content";
import { coach, site } from "./data/site";
import { labelFor, navPages, pages, pathFor, seoFor, trailFor, type Page } from "./data/seo";
import { extra } from "./data/extra";
import { articleSlugs } from "./data/articles";
import { BookButton, waLink } from "./components/ui";
import { Floating } from "./components/features";
import { CloseIcon, MenuIcon } from "./components/icons";
import { About, ArticlePage, ArticlesPage, Contact, FaqPage, Home, NotFound, Privacy, Programs } from "./pages";

const views = { "": Home, about: About, programs: Programs, articles: ArticlesPage, faq: FaqPage, contact: Contact, privacy: Privacy };

function parse(pathname: string): { lang: Lang; page: Page | null } {
  const parts = pathname.split("/").filter(Boolean);
  const lang: Lang = parts[0] === "en" ? "en" : "ar";
  if (lang === "en") parts.shift();
  const p = parts.join("/");
  return { lang, page: (pages as readonly string[]).includes(p) ? (p as Page) : null };
}

export default function App() {
  const { pathname, search } = useLocation();
  const { lang, page } = parse(pathname);
  const t = content[lang];
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    if (page === null) { document.title = t.notFound; return; }
    const s = seoFor(lang, page);
    document.title = s.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", s.description);
    const set = (q: string, attr: string, v: string) => document.querySelector(q)?.setAttribute(attr, v);
    set('link[rel="canonical"]', "href", s.canonical);
    set('link[hreflang="ar-QA"]', "href", s.alternates.ar);
    set('link[hreflang="en-QA"]', "href", s.alternates.en);
    set('link[hreflang="x-default"]', "href", s.alternates.ar);
    set('meta[property="og:title"]', "content", s.title);
    set('meta[property="og:description"]', "content", s.description);
    set('meta[property="og:url"]', "content", s.canonical);
    const ld = document.querySelector('script[type="application/ld+json"]');
    if (ld) ld.textContent = JSON.stringify(s.jsonLd);
  }, [pathname]);

  useEffect(() => {
    // ظهور تدريجي للأقسام التي تحت الشاشة فقط، دون إخفاء المحتوى عن محركات البحث
    const els = [...document.querySelectorAll<HTMLElement>("#main section")].filter((el) => el.getBoundingClientRect().top > window.innerHeight);
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.05 });
    els.forEach((el) => { el.classList.add("reveal"); io.observe(el); });
    return () => { io.disconnect(); els.forEach((el) => el.classList.remove("reveal", "in")); };
  }, [pathname]);

  const otherPath = pathFor(lang === "ar" ? "en" : "ar", page ?? "") + search;
  const links = navPages.map((p) => (
    <li key={p}>
      <NavLink end={p !== "articles"} to={pathFor(lang, p)} className={({ isActive }) => `block py-2 font-head font-bold transition hover:text-brand ${isActive ? "text-brand" : "text-sand"}`}>
        {labelFor(lang, p)}
      </NavLink>
    </li>
  ));

  return (
    <div className="flex min-h-screen flex-col bg-sand">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-brand focus:p-3">{t.skip}</a>
      <header className="sticky top-0 z-40 border-b border-sand/10 bg-ink/95 text-sand backdrop-blur">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-5 py-3">
          <Link to={pathFor(lang, "")} dir="ltr" className="font-head text-2xl font-extrabold">Fala<span className="text-brand">Filo</span></Link>
          <ul className="hidden gap-7 lg:flex">{links}</ul>
          <div className="flex items-center gap-3">
            <Link to={otherPath} hrefLang={lang === "ar" ? "en" : "ar"} className="rounded-full border border-sand/30 px-4 py-1.5 text-sm font-bold hover:border-brand">{t.other}</Link>
            <button type="button" className="grid h-10 w-10 place-items-center rounded-full bg-brand text-ink lg:hidden" aria-label={open ? extra[lang].close : t.menu} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>{open ? <CloseIcon /> : <MenuIcon />}</button>
          </div>
          {open && <ul id="mobile-menu" className="w-full pt-3 lg:hidden">{links}</ul>}
        </nav>
      </header>
      <main id="main" className="flex-1">
        {page && (
          <nav aria-label="breadcrumb" className="bg-sand-2 text-sm">
            <ol className="mx-auto flex max-w-6xl flex-wrap gap-2 px-5 py-3">
              {trailFor(lang, page).map((p, i, a) => (
                <li key={p} className="flex gap-2">
                  {i < a.length - 1 ? <><Link className="underline" to={pathFor(lang, p)}>{labelFor(lang, p)}</Link><span aria-hidden="true">/</span></> : <span aria-current="page" className="font-bold">{labelFor(lang, p)}</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <Routes>
          {(["ar", "en"] as const).flatMap((l) => [
            ...(Object.keys(views) as (keyof typeof views)[]).map((p) => {
              const V = views[p];
              return <Route key={l + p} path={pathFor(l, p)} element={<V lang={l} />} />;
            }),
            ...articleSlugs.map((s) => <Route key={l + s} path={pathFor(l, `articles/${s}`)} element={<ArticlePage lang={l} slug={s} />} />),
          ])}
          <Route path="*" element={<NotFound lang={lang} />} />
        </Routes>
      </main>
      <footer className="bg-ink pb-24 pt-14 text-sand">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <p dir="ltr" className="text-start font-head text-2xl font-extrabold rtl:text-right">Fala<span className="text-brand">Filo</span></p>
              <p className="mt-2 font-head font-bold">{coach[lang].name}</p>
              <p className="text-sm text-sand/70">{coach[lang].title}</p>
            </div>
            <nav aria-label={extra[lang].links}><p className="mb-2 font-head font-bold text-brand">{extra[lang].links}</p><ul>{links}</ul></nav>
            <div className="space-y-4">
              <BookButton lang={lang} />
              {site.whatsapp && <p>{extra[lang].phoneL}: <a className="font-bold underline" dir="ltr" href={waLink(t.wa)} target="_blank" rel="noopener">{site.phoneDisplay}</a></p>}
              <p className="text-sm text-sand/70">{t.disclaimer}</p>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap justify-between gap-3 border-t border-sand/10 pt-5 text-sm text-sand/70">
            <p>© {new Date().getFullYear()} {coach[lang].name}. {t.rights}.</p>
            <Link className="underline" to={pathFor(lang, "privacy")}>{extra[lang].privacy}</Link>
          </div>
        </div>
      </footer>
      <Floating lang={lang} />
    </div>
  );
}
