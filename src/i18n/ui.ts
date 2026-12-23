/**
 * All interface texts in both languages. Change wording here.
 * Case texts live in src/content/cases/.
 */
export const languages = { en: 'EN', uk: 'UA' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';
/** Home sections that the header menu links to. */
export type Section = 'cases' | 'about' | 'contact';

export const ui = {
  en: {
    'meta.title': 'Stacy Antoci — Product Designer',
    'meta.description': 'Product designer for mobile apps: analytics, flow audits, design systems.',
    'nav.cases': 'Cases',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.cv': 'CV',
    'nav.home': 'Stacy Antoci, home page',
    'nav.sections': 'Sections',
    'nav.menu': 'Menu',
    'nav.otherLang': 'Українською',
    'nav.switchLang': 'Українська версія',
    'hero.title1': 'Product',
    'hero.title2': 'designer',
    'hero.lead1': 'I love digging into the funnels of live apps: acquisition, activation, monetization and everything in between.',
    'hero.lead2': 'Every now and then I flirt with web projects.',
    'hero.formula1': 'I know the secret formula:',
    'hero.formula2': 'great product =',
    'hero.formula3': 'business goals × love for people',
    'hero.scroll': 'scroll',
    'hero.scrollLabel': 'Scroll to cases',
    'cases.title': 'Cases',
    'cases.read': 'Read case →',
    'cases.soon': 'Coming soon',
    'testimonials.title': 'What colleagues say',
    'testimonials.read': 'Read on LinkedIn ↗',
    'about.title': 'About',
    'about.board': 'Photo board, you can drag it',
    'about.hint': 'drag the board ✋',
    'contact.title': 'Contact',
    'contact.q': 'Looking for a product designer?',
    'contact.a': 'Let’s talk.',
    'contact.email': 'Email me',
    'case.back': 'Back to all cases',
    'case.role': 'Role',
    'case.timeline': 'Timeline',
    'case.team': 'Team',
    'case.platform': 'Platform',
    'case.tools': 'Tools',
    'case.deliverables': 'Deliverables',
    'case.contents': 'Contents',
    'case.next': 'Next case',
    '404.title': 'Page not found',
    '404.text': 'This page doesn’t exist. The link may be out of date.',
    '404.cta': 'Go to the home page',
    'footer.rights': 'All rights reserved.',
    'footer.contacts': 'Contacts',
  },
  uk: {
    'meta.title': 'Stacy Antoci — продуктова дизайнерка',
    'meta.description': 'Продуктова дизайнерка мобільних застосунків: аналітика, аудит флоу, дизайн-системи.',
    'nav.cases': 'Кейси',
    'nav.about': 'Про мене',
    'nav.contact': 'Контакти',
    'nav.cv': 'CV',
    'nav.home': 'Стася Анточ, на головну',
    'nav.sections': 'Розділи',
    'nav.menu': 'Меню',
    'nav.otherLang': 'English',
    'nav.switchLang': 'English version',
    'hero.title1': 'Продуктова',
    'hero.title2': 'дизайнерка',
    'hero.lead1': 'Люблю копатись у воронках живих застосунків: аквізишн, активація, монетизація й усе, що між ними.',
    'hero.lead2': 'Час від часу фліртую з вебом.',
    'hero.formula1': 'Знаю секретну формулу:',
    'hero.formula2': 'класний продукт =',
    'hero.formula3': 'бізнес-цілі × любов до людей',
    'hero.scroll': 'гортай',
    'hero.scrollLabel': 'Гортай до кейсів',
    'cases.title': 'Кейси',
    'cases.read': 'Читати кейс →',
    'cases.soon': 'Скоро',
    'testimonials.title': 'Що кажуть колеги',
    'testimonials.read': 'Читати в LinkedIn ↗',
    'about.title': 'Про мене',
    'about.board': 'Дошка з фото, її можна тягати',
    'about.hint': 'потягни дошку ✋',
    'contact.title': 'Контакти',
    'contact.q': 'Шукаєте продуктову дизайнерку?',
    'contact.a': 'Давайте поговоримо.',
    'contact.email': 'Написати на пошту',
    'case.back': 'До всіх кейсів',
    'case.role': 'Роль',
    'case.timeline': 'Тривалість',
    'case.team': 'Команда',
    'case.platform': 'Платформа',
    'case.tools': 'Інструменти',
    'case.deliverables': 'Що зроблено',
    'case.contents': 'Зміст',
    'case.next': 'Наступний кейс',
    '404.title': 'Сторінку не знайдено',
    '404.text': 'Такої сторінки нема. Можливо, посилання застаріло.',
    '404.cta': 'На головну',
    'footer.rights': 'Усі права захищені.',
    'footer.contacts': 'Контакти',
  },
} as const;

export type UiKey = keyof (typeof ui)['en'];

export function useTranslations(lang: Lang) {
  return (key: UiKey) => ui[lang][key] ?? ui[defaultLang][key];
}

/** Contacts. The email shows up only as the mailbox link (mailto) in the home footer. */
export const contacts = {
  email: 'stacyantoch@gmail.com',
  linkedin: 'https://www.linkedin.com/in/stacy-antoch-ui-ux-designer',
  telegram: 'https://t.me/StacyAntoch',
  cv: 'https://drive.google.com/file/d/1jhpde5CxjsSr1uNfuR7XmSfMNM35WXPS/view?usp=drive_link',
};

