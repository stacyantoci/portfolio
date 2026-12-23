/**
 * Recommendations from LinkedIn (home: the garland). Originals are in Ukrainian; English is a translation.
 * Shortened only by cutting — the authors' words are not changed. <b>…</b> = key words (dark, the rest is grey).
 * Name + surname + role (brief, 18.12). No company names (NDA).
 */
export const recommendationsUrl =
  'https://www.linkedin.com/in/stacy-antoch-ui-ux-designer/details/recommendations/?detailScreenTabIndex=0';

export const testimonials = [
  {
    name: { uk: 'Станіслав Радов', en: 'Stanislav Radov' },
    role: { uk: 'Flutter-розробник', en: 'Flutter developer' },
    quote: {
      uk: 'Її макети завжди <b>деталізовані й готові до імплементації</b>: описані стани, граничні випадки та поведінка на різних екранах. Вона вміє <b>знаходити баланс</b> між якістю UX, технічними обмеженнями та термінами розробки.',
      en: 'Her mockups are always <b>detailed and ready for implementation</b>: states, edge cases and behaviour on different screens are all described. She knows how to <b>find a balance</b> between UX quality, technical constraints and development deadlines.',
    },
  },
  {
    name: { uk: 'Анастасія Голобородько', en: 'Anastasiia Holoborodko' },
    role: { uk: 'Продуктова дизайнерка', en: 'Product designer' },
    quote: {
      uk: 'Стася <b>чудово проводить дослідження</b>, вміє знаходити інсайти та перетворювати їх на <b>продумані продуктові рішення</b>. Особливо цінно, що їй цікаво працювати не лише над візуальною складовою, а й занурюватися в <b>продукт, метрики та бізнес-контекст</b>.',
      en: 'Stacy is <b>great at research</b>: she finds insights and turns them into <b>well-thought-out product decisions</b>. What’s especially valuable is that she’s interested not only in the visual side, but also in diving into the <b>product, metrics and business context</b>.',
    },
  },
  {
    name: { uk: 'Богдан Ільків', en: 'Bohdan Ilkiv' },
    role: { uk: 'Senior/Lead Flutter-розробник', en: 'Senior/Lead Flutter developer' },
    quote: {
      uk: 'Вона дуже <b>уважна до деталей</b>, макети продумані до дрібниць, включно з edge-кейсами, тож у розробці <b>рідко виникали питання</b>. Зі Стасею <b>легко і приємно</b> в команді. Комунікабельна, відкрита до фідбеку, з чудовим почуттям гумору.',
      en: 'She is very <b>attentive to detail</b>, her mockups are thought through to the smallest thing, including edge cases, so <b>questions rarely came up</b> during development. Stacy is <b>easy and pleasant to work with</b> in a team. Communicative, open to feedback, with a great sense of humour.',
    },
  },
] as const;
