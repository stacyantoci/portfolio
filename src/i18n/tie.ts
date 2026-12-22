/**
 * Short words never hang at the end of a line (22.12, Stacy: "and" goes to the next line):
 * after a conjunction, preposition or article the space becomes non-breaking, so the word moves with the next one.
 * Works on plain text and on trusted HTML from src/data (tags are never touched: a short word must follow a space or «“"().
 */
const SHORT = 'а|і|й|у|в|з|із|зі|та|на|до|за|по|від|що|чи|не|як|ще|це|я|о|a|an|and|the|of|in|on|to|for|with|or|by|at|as|is|so|no|i';
const re = new RegExp(`(^|[\\s(«“"])(${SHORT}) (?=\\S)`, 'giu');

export function tie(text: string) {
  // twice: "і в" — the second word is caught on the second pass
  return text.replace(re, (_, a, b) => `${a}${b}\u00A0`).replace(re, (_, a, b) => `${a}${b}\u00A0`);
}
