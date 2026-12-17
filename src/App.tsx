import { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { content, type Lang } from "./data/content";
import { coach, site } from "./data/site";
import { pages, pathFor, seoFor, type Page } from "./data/seo";
import { About, Contact, FaqPage, Home, NotFound, Programs } from "./pages";

const views = { "": Home, about: About, programs: Programs, faq: FaqPage, contact: Contact };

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
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", s.canonical);
  }, [pathname]);

  const otherPath = pathFor(lang === "ar" ? "en" : "ar", page ?? "") + search;
  const links = pages.map((p) => (
    <li key={p}>
      <NavLink end to={pathFor(lang, p)} className={({ isActive }) => `block py-2 font-head font-bold transition hover:text-brand ${isActive ? "text-brand" : "text-sand"}`}>
        {t.nav[p || "home"]}
      </NavLink>
    </li>
  ));

  return (
    <div className="flex min-h-screen flex-col bg-sand">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-brand focus:p-3">{t.skip}</a>
      <header className="sticky top-0 z-40 bg-ink text-sand">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-5 py-3">
          <Link to={pathFor(lang, "")} dir="ltr" className="font-head text-2xl font-extrabold">Fala<span className="text-brand">Filo</span></Link>
          <ul className="hidden gap-7 lg:flex">{links}</ul>
          <div className="flex items-center gap-3">
            <Link to={otherPath} hrefLang={lang === "ar" ? "en" : "ar"} className="rounded-full border border-sand/30 px-4 py-1.5 text-sm font-bold hover:border-brand">{t.other}</Link>
            <button type="button" className="rounded-full bg-brand px-4 py-1.5 font-bold text-ink lg:hidden" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>{t.menu}</button>
          </div>
          {open && <ul id="mobile-menu" className="w-full pt-3 lg:hidden">{links}</ul>}
        </nav>
      </header>
      <main id="main" className="flex-1">
        <Routes>
          {(["ar", "en"] as const).flatMap((l) => pages.map((p) => {
            const V = views[p];
            return <Route key={l + p} path={pathFor(l, p)} element={<V lang={l} />} />;
          }))}
          <Route path="*" element={<NotFound lang={lang} />} />
        </Routes>
      </main>
      <footer className="bg-ink py-10 text-sand">
        <div className="mx-auto max-w-6xl space-y-4 px-5">
          <p className="font-head text-lg font-bold">{coach[lang].name} <span className="text-brand">|</span> {site.brand}</p>
          <ul className="flex flex-wrap gap-x-6">{links}</ul>
          <p className="max-w-2xl text-sm text-sand/70">{t.disclaimer}</p>
          <div className="flex flex-wrap justify-between gap-3 text-sm text-sand/70">
            <p>© {new Date().getFullYear()} {coach[lang].name}. {t.rights}.</p>
            <button type="button" className="underline" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>{t.top}</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
