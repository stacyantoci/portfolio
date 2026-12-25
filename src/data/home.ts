/**
 * Home page content that is more than a single interface string (those live in src/i18n/ui.ts):
 * case pockets, the badge, the "About" photos. Both languages side by side.
 * Texts come from the home proba (base/_proba-komponenty.*, agreed 22.12) — facts only from Stacy's own words.
 */
import type { ImageMetadata } from 'astro';
import lagomPlan from '../assets/home/lagom-plan.png';
import rockinSpirit from '../assets/home/rockin-spirit.png';
import ja from '../assets/about/ja.jpg';
import kava from '../assets/about/kava.jpg';
import snoubord from '../assets/about/snoubord.jpg';
import dyuna from '../assets/about/dyuna.jpg';
import buhgalteriya from '../assets/about/buhgalteriya.jpg';
import dambldor from '../assets/about/dambldor.jpg';

type T = { uk: string; en: string };

export interface Pocket {
  title: T;
  /** words of the title circled by the hand-drawn oval (must appear in the title exactly) */
  mark?: T;
  tags: { uk: string[]; en: string[] };
  shot?: ImageMetadata;
  /** the screenshot already has a phone frame — no frame of our own */
  framed?: boolean;
  /** the large white line on the pocket: x — its middle, k — size in pocket heights, r — tilt, d — path in a 100 × 100 field */
  line?: { x: string; k: number; r: string; d: string };
  /** case page slug in src/content/cases; without it the pocket says "Coming soon" */
  slug?: string;
}

/** Cases on the home page, two in a row. Pockets without a screenshot are hidden; one of them shows "Coming soon" once three cases are filled (24.12). */
export const pockets: Pocket[] = [
  {
    title: {
      uk: 'Як довести trial start до 10%: ресерч, гіпотеза і пейвол для AI-трекера калорій',
      en: 'How to get trial start to 10%: research, a hypothesis and a paywall for an AI calorie tracker',
    },
    mark: { uk: 'до 10%', en: 'to 10%' },
    tags: { uk: ['Навчальний проєкт', 'B2C', 'Брендинг', 'UI'], en: ['Case study', 'B2C', 'Branding', 'UI'] },
    shot: lagomPlan,
    // a leafy branch, one stroke
    line: { x: '25%', k: 1.45, r: '58deg', d: 'M50 104C46 84 58 70 50 50S54 14 48-6M50 82C30 84 16 72 14 54c18-2 34 8 36 28zM53 66c16 4 32-4 38-20-16-6-34 0-38 20zM50 46C32 46 20 34 20 18c16 0 30 10 30 28zM52 30c14 2 28-6 32-20-14-4-30 2-32 20zM46 78C36 74 26 66 20 58M57 62c10-2 20-8 28-14M46 42c-8-4-16-12-21-20M56 26c8-2 16-8 22-13' },
    framed: true,
    slug: 'calorie-tracker-paywall',
  },
  {
    title: {
      uk: 'Довший онбординг і нові пейволи: конверсія пейволу зросла на 38–44%',
      en: 'Longer onboarding and new paywalls: paywall conversion grew by 38–44%',
    },
    mark: { uk: 'на 38–44%', en: 'by 38–44%' },
    tags: { uk: ['Комерційний проєкт', 'iOS і Android', 'Метрики', 'B2C'], en: ['Commercial project', 'iOS & Android', 'Metrics', 'B2C'] },
    shot: rockinSpirit,
    framed: true,
    // a fossil spiral, one stroke
    line: { x: '76%', k: 1.5, r: '-8deg', d: 'M52 54c-5 1-7-6-2-8 9-3 15 7 10 14-8 11-26 6-27-9-1-19 22-28 38-17 20 14 16 44-6 54-28 13-60-8-60-39C5 14 38-8 70 2c20 6 32 22 36 40M44 44l-8-7M53 40l1-11M64 46l10-7M66 58l13 3M58 68l6 12M44 70l-6 12M34 60l-14 5M33 46l-14-7M42 33l-6-14M58 29l5-16M74 36l13-10M81 50l16-1M78 68l13 9' },
    slug: 'onboarding-paywalls',
  },
  { title: { uk: 'Скоро', en: 'Coming soon' }, tags: { uk: [], en: [] } },
  { title: { uk: 'Скоро', en: 'Coming soon' }, tags: { uk: [], en: [] } },
];

/** The badge on the hero: fields on the front; a childhood photo, a line and a handwritten note (2 lines) on the back. tap — instead of pull on a phone, where there is no strap to pull. Painted on a canvas by the page. */
export const badge = {
  uk: {
    title: 'ПОСВІДЧЕННЯ',
    fields: [['Ім\u02BCя', 'СТАСЯ АНТОЧ'], ['Спеціалізація', 'B2C · МОБІЛКА'], ['Статус', 'ВІДКРИТА ДО РОБОТИ']],
    pull: 'потягни мене ↓',
    tap: 'тиць',
    back: 'ура, мене знайшли!',
    note: ['мавпочка', 'теж рада'],
  },
  en: {
    title: 'ID CARD',
    fields: [['Name', 'STACY ANTOCH'], ['Specialization', 'B2C · MOBILE'], ['Status', 'OPEN TO WORK']],
    pull: 'pull me ↓',
    tap: 'tap me',
    back: 'yay, you found me!',
    note: ['the monkey', 'is happy too'],
  },
};

/**
 * "About" (24.12): polaroids a mini printer drops in a pile, the first one on top.
 * alt — for screen readers; t — the handwritten caption; g — colour under the photo while it loads.
 */
export const photos: { img: ImageMetadata; alt: T; t: T; g: string }[] = [
  { img: ja, alt: { uk: 'Стася всміхається, позаду зелені гори', en: 'Stacy smiling, green mountains behind her' }, t: { uk: 'Привіт, я Стася', en: 'Hi, I’m Stacy' }, g: '#cfe0c4' },
  { img: kava, alt: { uk: 'Чашка кави на тлі Тбілісі', en: 'A cup of coffee with Tbilisi in the background' }, t: { uk: 'Наполовину складаюсь з кави', en: 'Half made of coffee' }, g: 'linear-gradient(#efc7a4, #c98f68)' },
  { img: snoubord, alt: { uk: 'Стася їде на сноуборді, позаду засніжені гори', en: 'Stacy snowboarding, snowy mountains behind her' }, t: { uk: 'Коли чогось боюсь, роблю це наляканою', en: 'Scared? Doing it anyway' }, g: 'linear-gradient(#a9bfdf, #e8eef7)' },
  { img: dyuna, alt: { uk: 'Екран перемоги в грі за Дюною', en: 'Victory screen in a Dune board game app' }, t: { uk: '«Непереможна імператриця Дюни» © чоловік', en: '“Undefeated Empress of Dune” © my husband' }, g: 'linear-gradient(#ecd3a3, #c79a5b)' },
  { img: buhgalteriya, alt: { uk: 'Стася робить селфі в офісі біля принтера й показує язика', en: 'Stacy taking a selfie by the office printer, tongue out' }, t: { uk: 'Тут ще заступниця головного бухгалтера', en: 'Still a deputy chief accountant here' }, g: '#d9d6c4' },
  { img: dambldor, alt: { uk: 'Стася біля воскової фігури Дамблдора', en: 'Stacy next to a wax figure of Dumbledore' }, t: { uk: 'Лист був. Просто його несла Ерола', en: 'They sent my letter. With Errol' }, g: '#d8c3a0' },
];
