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
    'meta.description': 'Product designer investigating user problems until the case is closed.',
    'nav.cases': 'Case files',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.cv': 'CV',
    'hero.eyebrow': 'Product design investigations',
    'hero.title': 'Hi, I’m Stacy — a product designer who investigates before designing',
    'hero.text': 'I collect evidence, question assumptions and follow the clues until the user problem is solved.',
    'hero.cta': 'Open the case files',
    'cases.eyebrow': 'Archive',
    'cases.title': 'Case files',
    'cases.open': 'Open case',
    'cases.classified': 'Classified',
    'cases.soon': 'Coming soon',
    'cases.file': 'Case file №',
    'testimonials.eyebrow': 'Witness statements',
    'testimonials.title': 'What my teammates say',
    'testimonials.note': 'Excerpts from LinkedIn recommendations, translated from Ukrainian.',
    'break.eyebrow': 'Coffee break',
    'break.title': 'Even detectives need a *break*',
    'break.text': 'Placeholder for the fun section: memes, sketches, behind-the-scenes.',
    'about.eyebrow': 'Detective profile',
    'about.title': 'About me',
    'about.text': 'Placeholder: who you are, how you work, what drives you. 3–5 short paragraphs.',
    'contact.eyebrow': 'Open a new case',
    'contact.title': 'Got a case for me?',
    'contact.text': 'Let’s talk about your product and the problems worth solving.',
    'contact.cta': 'Get in touch',
    'case.back': 'Back to all cases',
    'case.role': 'Role',
    'case.timeline': 'Timeline',
    'case.team': 'Team',
    'case.platform': 'Platform',
    'case.deliverables': 'Deliverables',
    'case.contents': 'Investigation',
    'case.next': 'Next case',
    'case.more': 'More case files',
    '404.title': 'Case not found',
    '404.text': 'The evidence points nowhere. This page doesn’t exist.',
    '404.cta': 'Back to headquarters',
    'footer.rights': 'All rights reserved.',
  },
  uk: {
    'meta.title': 'Stacy Antoci — продуктова дизайнерка',
    'meta.description': 'Продуктова дизайнерка, яка розслідує проблеми користувачів, доки справу не закрито.',
    'nav.cases': 'Справи',
    'nav.about': 'Про мене',
    'nav.contact': 'Контакти',
    'nav.cv': 'CV',
    'hero.eyebrow': 'Розслідування в продуктовому дизайні',
    'hero.title': 'Привіт, я Стася — продуктова дизайнерка, яка спершу розслідує, а потім дизайнить',
    'hero.text': 'Збираю докази, перевіряю припущення й іду за слідами, доки проблему користувача не розкрито.',
    'hero.cta': 'Відкрити справи',
    'cases.eyebrow': 'Архів',
    'cases.title': 'Справи',
    'cases.open': 'Відкрити справу',
    'cases.classified': 'Засекречено',
    'cases.soon': 'Скоро',
    'cases.file': 'Справа №',
    'testimonials.eyebrow': 'Свідчення',
    'testimonials.title': 'Що кажуть колеги',
    'testimonials.note': 'Фрагменти рекомендацій у LinkedIn.',
    'break.eyebrow': 'Перерва на каву',
    'break.title': 'Навіть детективам потрібна *перерва*',
    'break.text': 'Заглушка для секції з гумором: меми, скетчі, закулісся.',
    'about.eyebrow': 'Досьє детектива',
    'about.title': 'Про мене',
    'about.text': 'Заглушка: хто ви, як працюєте, що вас драйвить. 3–5 коротких абзаців.',
    'contact.eyebrow': 'Відкрити нову справу',
    'contact.title': 'Маєте для мене справу?',
    'contact.text': 'Поговорімо про ваш продукт і проблеми, які варто розв’язати.',
    'contact.cta': 'Написати мені',
    'case.back': 'До всіх справ',
    'case.role': 'Роль',
    'case.timeline': 'Тривалість',
    'case.team': 'Команда',
    'case.platform': 'Платформа',
    'case.deliverables': 'Що зроблено',
    'case.contents': 'Хід розслідування',
    'case.next': 'Наступна справа',
    'case.more': 'Інші справи',
    '404.title': 'Справу не знайдено',
    '404.text': 'Докази нікуди не ведуть. Такої сторінки не існує.',
    '404.cta': 'Повернутися в штаб',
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
