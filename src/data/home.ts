/**
 * Home page content that is more than a single interface string (those live in src/i18n/ui.ts):
 * case pockets, the badge, the "About" board. Both languages side by side.
 * Texts come from the home proba (base/_proba-komponenty.*, agreed 22.12) — facts only from Stacy's own words.
 */
import type { ImageMetadata } from 'astro';
import lagomHome from '../assets/home/lagom-home.png';
import rockinOnboarding from '../assets/home/rockin-onboarding.png';

type T = { uk: string; en: string };

export interface Pocket {
  title: T;
  /** words of the title circled by the hand-drawn oval (must appear in the title exactly) */
  mark?: T;
  tags: { uk: string[]; en: string[] };
  shot?: ImageMetadata;
  /** the screenshot already has a phone frame (Lagom) — no frame of our own */
  framed?: boolean;
  /** case page slug in src/content/cases; without it the pocket says "Coming soon" */
  slug?: string;
}

/** Cases on the home page: 2 × 2 pockets. Places 3 and 4 are "Coming soon" (22.12). */
export const pockets: Pocket[] = [
  {
    title: {
      uk: 'Як довести trial start до 10%: ресерч, гіпотеза і пейвол для AI-трекера калорій',
      en: 'How to get trial start to 10%: research, a hypothesis and a paywall for an AI calorie tracker',
    },
    mark: { uk: 'до 10%', en: 'to 10%' },
    tags: { uk: ['Навчальний проєкт', 'B2C', 'Брендинг', 'UI'], en: ['Case study', 'B2C', 'Branding', 'UI'] },
    shot: lagomHome,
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
    shot: rockinOnboarding,
    slug: 'onboarding-paywalls',
  },
  { title: { uk: 'Скоро', en: 'Coming soon' }, tags: { uk: [], en: [] } },
  { title: { uk: 'Скоро', en: 'Coming soon' }, tags: { uk: [], en: [] } },
];

/** The badge on the hero: fields on the front, a line on the back. Painted on a canvas by the page. */
export const badge = {
  uk: {
    title: 'ПОСВІДЧЕННЯ',
    fields: [['Ім\u02BCя', 'СТАСЯ АНТОЧ'], ['Спеціалізація', 'B2C · МОБІЛКА'], ['Статус', 'ВІДКРИТА ДО РОБОТИ']],
    pull: 'потягни мене ↓',
    back: 'о, ти мене перевернула',
  },
  en: {
    title: 'ID CARD',
    fields: [['Name', 'STACY ANTOCH'], ['Specialization', 'B2C · MOBILE'], ['Status', 'OPEN TO WORK']],
    pull: 'pull me ↓',
    back: 'oh, you flipped me',
  },
};

/**
 * "About": a FigJam-like board you can drag. Facts are captions under the photos (no separate text, 22.12).
 * x, y — from the top left corner of the 1800 × 1100 board; r — tilt in degrees. Photos are placeholders for now.
 */
export const board = {
  label: { uk: 'Поза роботою', en: 'Off work' },
  photo: { uk: 'тут фото', en: 'photo' },
  photos: [
    { x: 480, y: 300, r: 4, ph: { uk: 'музика', en: 'music' }, t: { uk: 'Чим ближче дедлайн, тим важчий рок', en: 'The closer the deadline, the heavier the rock' } },
    { x: 790, y: 380, r: -3, ph: { uk: 'кава, Тбілісі', en: 'coffee, Tbilisi' }, t: { uk: 'Я наполовину складаюсь з кави', en: 'I’m half made of coffee' } },
    { x: 1100, y: 330, r: 2, ph: { uk: 'сноуборд', en: 'snowboard' }, t: { uk: 'Коли чогось боюсь, роблю це наляканою', en: 'When I’m scared of something, I do it scared' } },
    { x: 620, y: 720, r: -5, ph: { uk: 'Гоґвортс', en: 'Hogwarts' }, t: { uk: 'Маю в щоденнику зауваження, що читала Гаррі Поттера на уроках', en: 'I have a note in my school diary for reading Harry Potter in class' } },
    { x: 960, y: 770, r: 5, ph: { uk: 'Дюна', en: 'Dune' }, t: { uk: '«Непереможна імператриця Дюни» © чоловік', en: '“The invincible Empress of Dune” © my husband' } },
  ] as { x: number; y: number; r: number; ph: T; t: T }[],
  reacts: [
    { x: 760, y: 340, r: -8, e: '👍' },
    { x: 1150, y: 730, r: 6, e: '❤️' },
    { x: 585, y: 670, r: -4, e: '+1', bold: true },
    { x: 1300, y: 300, r: 10, e: '⭐' },
  ],
};
