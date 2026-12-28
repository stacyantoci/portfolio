/**
 * Recommendations from LinkedIn (home: the garland). Originals are in Ukrainian; English is a translation.
 * Shortened only by cutting — the authors' words are not changed. One or two sentences each, one colour (28.12).
 * Name + surname + role (brief, 18.12). No company names (NDA).
 */
export const recommendationsUrl =
  'https://www.linkedin.com/in/stacy-antoch-ui-ux-designer/details/recommendations/?detailScreenTabIndex=0';

export const testimonials = [
  {
    name: { uk: 'Станіслав Радов', en: 'Stanislav Radov' },
    role: { uk: 'Flutter-розробник', en: 'Flutter developer' },
    quote: {
      uk: 'Її макети завжди деталізовані й готові до імплементації: описані стани, граничні випадки та поведінка на різних екранах.',
      en: 'Her mockups are always detailed and ready for implementation: states, edge cases and behaviour on different screens are all described.',
    },
  },
  {
    name: { uk: 'Анастасія Голобородько', en: 'Anastasiia Holoborodko' },
    role: { uk: 'Продуктова дизайнерка', en: 'Product designer' },
    quote: {
      uk: 'Стася чудово проводить дослідження, вміє знаходити інсайти та перетворювати їх на продумані продуктові рішення.',
      en: 'Stacy is great at research: she finds insights and turns them into well-thought-out product decisions.',
    },
  },
  {
    name: { uk: 'Богдан Ільків', en: 'Bohdan Ilkiv' },
    role: { uk: 'Senior/Lead Flutter-розробник', en: 'Senior/Lead Flutter developer' },
    quote: {
      uk: 'Зі Стасею легко і приємно в команді. Комунікабельна, відкрита до фідбеку, з чудовим почуттям гумору.',
      en: 'Stacy is easy and pleasant to work with in a team. Communicative, open to feedback, with a great sense of humour.',
    },
  },
] as const;
