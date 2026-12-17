import { content, type Lang } from "./content";
import { coach, site } from "./site";

export const pages = ["", "about", "programs", "faq", "contact"] as const;
export type Page = (typeof pages)[number];
export const pathFor = (lang: Lang, page: Page) =>
  lang === "ar" ? `/${page}` : page ? `/en/${page}` : "/en";

// [title, description]
const meta: Record<Lang, Record<Page, [string, string]>> = {
  ar: {
    "": ["مدرب شخصي في قطر | الكابتن أيمن سيد - FalaFilo", "الكابتن أيمن سيد مدرب شخصي في قطر: برامج قوة ولياقة وخسارة دهون مع إرشاد غذائي ومتابعة. برامج من 4 إلى 12 أسبوعاً. احجز استشارتك المجانية."],
    about: ["عن الكابتن أيمن سيد | مدرب قوة ولياقة في قطر", "تعرف على الكابتن أيمن سيد، مدرب القوة واللياقة في قطر، وأسلوبه في التدريب: أداء صحيح وتدرج محسوب وعادات غذائية تناسب حياتك."],
    programs: ["برامج التدريب الشخصي في قطر | أيمن سيد", "ثلاثة برامج تدريب شخصي في قطر: المبتدئ 4 أسابيع، المتوسط 8 أسابيع، المتقدم 12 أسبوعاً، مع إرشاد غذائي ومتابعة من الكابتن أيمن سيد."],
    faq: ["أسئلة شائعة عن التدريب الشخصي في قطر | FalaFilo", "إجابات عن أكثر الأسئلة شيوعاً: هل تحتاج خبرة سابقة؟ كم مدة البرامج؟ هل تشمل التغذية؟ وكيف تعرف السعر مع الكابتن أيمن سيد في قطر."],
    contact: ["احجز استشارة مجانية | مدرب شخصي في قطر", "تواصل مع الكابتن أيمن سيد واحجز استشارتك المجانية عبر واتساب. أخبرنا بهدفك ومستواك لنقترح عليك برنامج التدريب المناسب لك في قطر."],
  },
  en: {
    "": ["Personal Trainer in Qatar | Coach Ayman Sayed", "Coach Ayman Sayed, personal trainer in Qatar: strength, fitness and fat-loss programs with nutrition guidance and follow-up. Book a free consultation."],
    about: ["About Coach Ayman Sayed | Strength Coach in Qatar", "Meet Coach Ayman Sayed, a strength and conditioning coach in Qatar, and his approach: correct form, measured progression and realistic nutrition."],
    programs: ["Personal Training Programs in Qatar | Ayman Sayed", "Three personal training programs in Qatar: 4-week beginner, 8-week intermediate and 12-week advanced, with nutrition guidance from Coach Ayman Sayed."],
    faq: ["Personal Training FAQ in Qatar | FalaFilo", "Answers about experience needed, program length, nutrition guidance, pricing and injuries before you start training with Coach Ayman Sayed in Qatar."],
    contact: ["Book a Free Consultation | Trainer in Qatar", "Contact Coach Ayman Sayed and book a free consultation on WhatsApp. Share your goal and level to get the right training program for you in Qatar."],
  },
};

export function seoFor(lang: Lang, page: Page) {
  const [title, description] = meta[lang][page];
  const url = (l: Lang) => site.url + pathFor(l, page);
  const t = content[lang];
  const person = {
    "@type": "Person", "@id": `${site.url}/#coach`, name: coach[lang].name, jobTitle: coach[lang].title, url: site.url,
    ...(site.photo && { image: site.url + site.photo }),
    sameAs: Object.values(site.social).filter(Boolean),
  };
  const graph: object[] = [
    person,
    {
      "@type": "ProfessionalService", "@id": `${site.url}/#service`, name: `${site.brand} - ${coach[lang].name}`, url: site.url,
      image: `${site.url}/og-image.jpg`, areaServed: { "@type": "Country", name: "Qatar" }, founder: { "@id": `${site.url}/#coach` },
      ...(site.whatsapp && { telephone: `+${site.whatsapp}` }), ...(site.email && { email: site.email }),
    },
  ];
  if (page) graph.push({ "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: t.nav.home, item: site.url + pathFor(lang, "") },
    { "@type": "ListItem", position: 2, name: t.nav[page], item: url(lang) },
  ] });
  if (page === "faq") graph.push({ "@type": "FAQPage", mainEntity: t.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
  return { title, description, canonical: url(lang), alternates: { ar: url("ar"), en: url("en") }, jsonLd: { "@context": "https://schema.org", "@graph": graph } };
}
