/**
 * All interface texts in both languages. Change wording here.
 * Case texts live in src/content/cases/.
 */
export const languages = { en: 'EN', uk: 'UA' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

export const ui = {
  en: {
    'meta.title': 'Stacy Antoci — Product Designer',
    'meta.description': 'Product designer for mobile apps: analytics, flow audits, design systems.',
    'nav.cases': 'Cases',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.cv': 'CV',
    'hero.title': 'I’m Stacy Antoci, a product designer. I find where a product loses people and fix it together with the team.',
    'hero.text': 'Subscription mobile apps: onboarding, analytics, flow audits, design systems.',
    'hero.cta': 'View cases',
    'cases.title': 'Cases',
    'cases.open': 'View case',
    'cases.classified': 'Under NDA',
    'cases.soon': 'Coming soon',
    'cases.file': 'Case ',
    'testimonials.title': 'What my teammates say',
    'testimonials.note': 'Excerpts from LinkedIn recommendations, translated from Ukrainian.',
    'break.title': 'Coffee break',
    'break.text': 'Placeholder for the fun section: memes, sketches, behind-the-scenes.',
    'about.title': 'About me',
    'about.text': 'Placeholder: who you are, how you work, what drives you. 3–5 short paragraphs.',
    'contact.title': 'Have a task?',
    'contact.text': 'Write to me, let’s talk it over.',
    'contact.cta': 'Get in touch',
    'case.back': 'Back to all cases',
    'case.role': 'Role',
    'case.timeline': 'Timeline',
    'case.team': 'Team',
    'case.platform': 'Platform',
    'case.deliverables': 'Deliverables',
    'case.contents': 'Contents',
    'case.next': 'Next case',
    '404.title': 'Page not found',
    '404.text': 'This page doesn’t exist. The link may be out of date.',
    '404.cta': 'Go to the home page',
    'footer.rights': 'All rights reserved.',
  },
  uk: {
    'meta.title': 'Stacy Antoci — продуктова дизайнерка',
    'meta.description': 'Продуктова дизайнерка мобільних застосунків: аналітика, аудит флоу, дизайн-системи.',
    'nav.cases': 'Кейси',
    'nav.about': 'Про мене',
    'nav.contact': 'Контакти',
    'nav.cv': 'CV',
    'hero.title': 'Я Стася Анточ, продуктова дизайнерка. Шукаю, де продукт втрачає людей, і виправляю це разом із командою.',
    'hero.text': 'Мобільні застосунки з підпискою: онбординг, аналітика, аудит флоу, дизайн-системи.',
    'hero.cta': 'Дивитися кейси',
    'cases.title': 'Кейси',
    'cases.open': 'Дивитися кейс',
    'cases.classified': 'Під NDA',
    'cases.soon': 'Скоро',
    'cases.file': 'Кейс ',
    'testimonials.title': 'Що кажуть колеги',
    'testimonials.note': 'Фрагменти рекомендацій у LinkedIn.',
    'break.title': 'Каво-брейк',
    'break.text': 'Заглушка для секції з гумором: меми, скетчі, закулісся.',
    'about.title': 'Про мене',
    'about.text': 'Заглушка: хто ви, як працюєте, що вас драйвить. 3–5 коротких абзаців.',
    'contact.title': 'Маєте задачу?',
    'contact.text': 'Напишіть мені, обговоримо.',
    'contact.cta': 'Написати мені',
    'case.back': 'До всіх кейсів',
    'case.role': 'Роль',
    'case.timeline': 'Тривалість',
    'case.team': 'Команда',
    'case.platform': 'Платформа',
    'case.deliverables': 'Що зроблено',
    'case.contents': 'Зміст',
    'case.next': 'Наступний кейс',
    '404.title': 'Сторінку не знайдено',
    '404.text': 'Такої сторінки нема. Можливо, посилання застаріло.',
    '404.cta': 'На головну',
    'footer.rights': 'Усі права захищені.',
  },
} as const;

export type UiKey = keyof (typeof ui)['en'];

export function useTranslations(lang: Lang) {
  return (key: UiKey) => ui[lang][key] ?? ui[defaultLang][key];
}

/** Contacts — fill in real links. */
export const contacts = {
  email: 'hello@example.com',
  linkedin: 'https://www.linkedin.com/',
  telegram: '',
  cv: '',
};

/** Case number as shown on cards and case pages: "001" → "01". */
export function caseNo(n: string | number) {
  return String(Number(n)).padStart(2, '0');
}
