import type { Lang } from "./content";

export const articleSlugs = ["start-strength-training", "nutrition-basics", "training-in-qatar-summer"] as const;
export type Slug = (typeof articleSlugs)[number];
export const published = "2026-12-17";

type Article = { title: string; description: string; intro: string; sections: [string, string][] };

export const articles: Record<Lang, Record<Slug, Article>> = {
  ar: {
    "start-strength-training": {
      title: "كيف تبدأ تمارين القوة بأمان",
      description: "دليل مبسط للمبتدئين لبدء تمارين القوة بأمان: الحركات الأساسية، والإحماء، والتدرج في الأوزان، وأهمية الراحة بين الحصص التدريبية.",
      intro: "بداية صحيحة أهم من بداية قوية. هذه أساسيات تساعدك على التقدم دون استعجال.",
      sections: [
        ["ابدأ بالحركات الأساسية", "تعلّم القرفصاء والدفع والسحب ورفع الورك بوزن خفيف أو بوزن الجسم، ولا تزد الحمل قبل أن يثبت أداؤك."],
        ["لا تتجاوز الإحماء", "خصص 5 إلى 10 دقائق لحركة خفيفة ثم مجموعات تمهيدية بأوزان أقل قبل أول تمرين."],
        ["تدرّج في الأحمال", "زد الوزن أو التكرارات بخطوات صغيرة عندما تنهي مجموعاتك بأداء سليم. دوّن تمارينك لترى تقدمك."],
        ["أعط جسمك راحة", "يومان إلى ثلاثة أيام تدريب في الأسبوع بداية مناسبة لكثيرين. النوم الجيد جزء من البرنامج. توقف عند الألم الحاد واستشر مختصاً."],
      ],
    },
    "nutrition-basics": {
      title: "أساسيات التغذية لمن يتمرن",
      description: "أساسيات تغذية بسيطة لمن يتمرن: البروتين في وجباتك، والخضار والفاكهة، وشرب الماء، وبناء عادات غذائية يمكنك الاستمرار عليها.",
      intro: "لا تحتاج إلى نظام معقد. تحتاج إلى عادات واضحة تستطيع تكرارها.",
      sections: [
        ["بروتين في كل وجبة", "مصادر مثل الدجاج والسمك والبيض والألبان والبقول تساعد على التعافي وبناء العضلات."],
        ["نصف الطبق خضار", "الخضار والفاكهة تعطيك أليافاً وعناصر غذائية وتساعد على الشبع."],
        ["الماء قبل وأثناء وبعد", "وزّع شرب الماء على يومك ولا تنتظر العطش، خاصة في الأجواء الحارة."],
        ["تجنب الحلول القاسية", "الحرمان الشديد يصعب الاستمرار عليه. إن كانت لديك حالة صحية فاستشر طبيبك أو أخصائي تغذية."],
      ],
    },
    "training-in-qatar-summer": {
      title: "التمرين في صيف قطر: نصائح للسلامة",
      description: "نصائح للتمرين بأمان في صيف قطر: اختيار الوقت المناسب، والتدريب في أماكن مكيفة، وشرب الماء، ومعرفة علامات الإجهاد الحراري.",
      intro: "الحرارة والرطوبة المرتفعة تزيد الجهد على جسمك. خطط لتمرينك وفقاً لها.",
      sections: [
        ["اختر المكان والوقت", "تمرّن في صالة مكيفة خلال أشهر الحر، وإن خرجت فليكن في الصباح الباكر أو المساء مع متابعة حالة الطقس."],
        ["اشرب بانتظام", "ابدأ تمرينك وأنت مرتوٍ، واشرب على فترات قصيرة أثناءه."],
        ["ارتدِ ملابس مناسبة", "الملابس الخفيفة فاتحة اللون التي تسمح بمرور الهواء تساعد على تبريد الجسم."],
        ["اعرف علامات الخطر", "الدوخة أو الغثيان أو الصداع الشديد تعني التوقف فوراً والانتقال إلى مكان بارد. التشوش أو الإغماء حالة طارئة: اتصل بالرقم 999."],
      ],
    },
  },
  en: {
    "start-strength-training": {
      title: "How to start strength training safely",
      description: "A simple beginner guide to starting strength training safely: the key movements, warming up, adding weight gradually and resting between sessions.",
      intro: "A correct start matters more than a hard one. These basics help you progress without rushing.",
      sections: [["Start with the key movements", "Learn the squat, push, pull and hip hinge with light or body weight. Do not add load until your form is steady."], ["Don't skip the warm-up", "Spend 5 to 10 minutes moving lightly, then do lighter sets before your first exercise."], ["Progress gradually", "Add weight or reps in small steps once you finish your sets with good form. Log your workouts."], ["Rest", "Two to three sessions a week suits many beginners. Sleep is part of the program. Stop if you feel sharp pain and see a professional."]],
    },
    "nutrition-basics": {
      title: "Nutrition basics for people who train",
      description: "Simple nutrition basics for people who train: protein with meals, vegetables and fruit, staying hydrated and building eating habits you can keep.",
      intro: "You don't need a complicated diet. You need clear habits you can repeat.",
      sections: [["Protein with every meal", "Chicken, fish, eggs, dairy and legumes support recovery and muscle building."], ["Half your plate vegetables", "Vegetables and fruit add fibre and nutrients and help you feel full."], ["Drink through the day", "Spread water across your day instead of waiting to be thirsty, especially in heat."], ["Avoid harsh fixes", "Severe restriction is hard to sustain. If you have a health condition, ask a doctor or dietitian."]],
    },
    "training-in-qatar-summer": {
      title: "Training in the Qatar summer: staying safe",
      description: "How to train safely in the Qatar summer: choose the right time, train in air-conditioned spaces, stay hydrated and know the signs of heat stress.",
      intro: "Heat and humidity make your body work harder. Plan your training around them.",
      sections: [["Pick the place and time", "Train indoors in the hot months. If you go outside, choose early morning or evening and check the weather."], ["Drink regularly", "Start hydrated and sip often during your session."], ["Dress for it", "Light-coloured, breathable clothing helps you cool."], ["Know the warning signs", "Dizziness, nausea or a bad headache mean stop and cool down. Confusion or fainting is an emergency: call 999."]],
    },
  },
};
