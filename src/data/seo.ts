import { content, type Lang } from "./content";
import { coach, site } from "./site";
import { extra } from "./extra";
import { articles, articleSlugs, dates, type Slug } from "./articles";

export const navPages = ["", "about", "programs", "articles", "faq", "contact"] as const;
export const pages = [...navPages, "privacy", ...articleSlugs.map((s) => `articles/${s}` as const)] as const;
export type Page = (typeof pages)[number];
export const pathFor = (lang: Lang, page: Page) =>
  lang === "ar" ? `/${page}` : page ? `/en/${page}` : "/en";

// [title, description]
const meta: Record<Lang, Record<string, [string, string]>> = {
  ar: {
    articles: ["مقالات اللياقة والتغذية | الكابتن أيمن سيد", "مقالات عملية من الكابتن أيمن سيد عن بدء تمارين القوة بأمان وأساسيات التغذية والتمرين في صيف قطر، مكتوبة بلغة بسيطة تساعدك على البدء."],
    privacy: ["سياسة الخصوصية | FalaFilo - أيمن سيد", "سياسة الخصوصية لموقع المدرب أيمن سيد: كيف نتعامل مع البيانات التي تكتبها في نموذج الحجز، وملفات تعريف الارتباط، وبيانات الاستضافة."],
    "": ["مدرب شخصي في قطر | الكابتن أيمن سيد - FalaFilo", "الكابتن أيمن سيد مدرب شخصي في قطر: برامج قوة ولياقة وخسارة دهون مع إرشاد غذائي ومتابعة. برامج من 4 إلى 12 أسبوعاً. احجز استشارتك المجانية."],
    about: ["عن الكابتن أيمن سيد | مدرب قوة ولياقة في قطر", "تعرف على الكابتن أيمن سيد، مدرب القوة واللياقة في قطر، وأسلوبه في التدريب: أداء صحيح وتدرج محسوب وعادات غذائية تناسب حياتك."],
    programs: ["برامج التدريب الشخصي في قطر | أيمن سيد", "ثلاثة برامج تدريب شخصي في قطر: المبتدئ 4 أسابيع، المتوسط 8 أسابيع، المتقدم 12 أسبوعاً، مع إرشاد غذائي ومتابعة من الكابتن أيمن سيد."],
    faq: ["أسئلة شائعة عن التدريب الشخصي في قطر | FalaFilo", "إجابات عن أكثر الأسئلة شيوعاً: هل تحتاج خبرة سابقة؟ كم مدة البرامج؟ هل تشمل التغذية؟ وكيف تعرف السعر مع الكابتن أيمن سيد في قطر."],
    contact: ["احجز استشارة مجانية | مدرب شخصي في قطر", "تواصل مع الكابتن أيمن سيد واحجز استشارتك المجانية عبر واتساب. أخبرنا بهدفك ومستواك لنقترح عليك برنامج التدريب المناسب لك في قطر."],
  },
  en: {
    articles: ["Fitness & Nutrition Articles | Ayman Sayed", "Practical articles from Coach Ayman Sayed on starting strength training safely, nutrition basics and training in the Qatar summer, in plain language."],
    privacy: ["Privacy Policy | FalaFilo - Ayman Sayed", "Privacy policy for Coach Ayman Sayed's website: how details typed into the booking form are handled, plus cookies, analytics and hosting data."],
    "": ["Personal Trainer in Qatar | Coach Ayman Sayed", "Coach Ayman Sayed, personal trainer in Qatar: strength, fitness and fat-loss programs with nutrition guidance and follow-up. Book a free consultation."],
    about: ["About Coach Ayman Sayed | Strength Coach in Qatar", "Meet Coach Ayman Sayed, a strength and conditioning coach in Qatar, and his approach: correct form, measured progression and realistic nutrition."],
    programs: ["Personal Training Programs in Qatar | Ayman Sayed", "Three personal training programs in Qatar: 4-week beginner, 8-week intermediate and 12-week advanced, with nutrition guidance from Coach Ayman Sayed."],
    faq: ["Personal Training FAQ in Qatar | FalaFilo", "Answers about experience needed, program length, nutrition guidance, pricing and injuries before you start training with Coach Ayman Sayed in Qatar."],
    contact: ["Book a Free Consultation | Trainer in Qatar", "Contact Coach Ayman Sayed and book a free consultation on WhatsApp. Share your goal and level to get the right training program for you in Qatar."],
  },
};

const slugOf = (page: Page) => (page.startsWith("articles/") ? (page.slice(9) as Slug) : null);

export function labelFor(lang: Lang, page: Page): string {
  const slug = slugOf(page);
  if (slug) return articles[lang][slug].title;
  if (page === "articles" || page === "privacy") return extra[lang][page];
  return content[lang].nav[(page || "home") as keyof (typeof content)["ar"]["nav"]];
}

export function trailFor(lang: Lang, page: Page): Page[] {
  return page === "" ? [""] : slugOf(page) ? ["", "articles", page] : ["", page];
}

export function seoFor(lang: Lang, page: Page) {
  const slug = slugOf(page);
  const [title, description] = slug
    ? [`${articles[lang][slug].title} | FalaFilo`.length <= 65 ? `${articles[lang][slug].title} | FalaFilo` : articles[lang][slug].title, articles[lang][slug].description]
    : meta[lang][page];
  const url = (l: Lang) => site.url + pathFor(l, page);
  const t = content[lang];
  const coachId = `${site.url}/#coach`, webId = `${site.url}/#website`, image = `${site.url}/og-image.jpg`;
  const graph: object[] = [
    { "@type": "WebSite", "@id": webId, url: site.url, name: site.brand, inLanguage: ["ar-QA", "en"] },
    { "@type": "WebPage", "@id": url(lang), url: url(lang), name: title, description, inLanguage: lang === "ar" ? "ar-QA" : "en", isPartOf: { "@id": webId }, primaryImageOfPage: image },
    { "@type": "Person", "@id": coachId, name: coach[lang].name, jobTitle: coach[lang].title, url: site.url,
      ...(site.photo && { image: site.url + site.photo }), sameAs: Object.values(site.social).filter(Boolean) },
    { "@type": "ProfessionalService", "@id": `${site.url}/#service`, name: `${site.brand} - ${coach[lang].name}`, url: site.url,
      image, areaServed: { "@type": "Country", name: "Qatar" }, founder: { "@id": coachId },
      ...(site.whatsapp && { telephone: `+${site.whatsapp}`, contactPoint: { "@type": "ContactPoint", telephone: `+${site.whatsapp}`, contactType: "customer service", areaServed: "QA", availableLanguage: ["Arabic", "English"] } }), ...(site.email && { email: site.email }) },
  ];
  if (page) graph.push({ "@type": "BreadcrumbList", itemListElement: trailFor(lang, page).map((p, i) => ({ "@type": "ListItem", position: i + 1, name: labelFor(lang, p), item: site.url + pathFor(lang, p) })) });
  if (page === "faq") graph.push({ "@type": "FAQPage", mainEntity: t.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
  if (page === "programs") t.plans.forEach((p) => graph.push({ "@type": "Service", name: p.name, description: p.desc, serviceType: "Personal training", provider: { "@id": coachId }, areaServed: "Qatar" }));
  if (page === "articles") graph.push({ "@type": "Blog", "@id": `${url(lang)}#blog`, name: extra[lang].articles, inLanguage: lang === "ar" ? "ar-QA" : "en", blogPost: articleSlugs.map((s) => ({ "@type": "BlogPosting", headline: articles[lang][s].title, url: site.url + pathFor(lang, `articles/${s}`), datePublished: dates[s] })) });
  if (slug) graph.push({ "@type": "Article", headline: articles[lang][slug].title, description, image, datePublished: dates[slug], dateModified: dates[slug], inLanguage: lang === "ar" ? "ar-QA" : "en", articleSection: articles[lang][slug].tag, author: { "@id": coachId }, publisher: { "@id": coachId }, mainEntityOfPage: { "@id": url(lang) } });
  return { title, description, published: slug ? dates[slug] : "", author: coach[lang].name, type: slug ? "article" : "website", canonical: url(lang), alternates: { ar: url("ar"), en: url("en") }, jsonLd: { "@context": "https://schema.org", "@graph": graph } };
}
