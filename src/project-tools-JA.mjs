import japanese from "./project-tools-JA.json" with { type: "json" };

const escapePattern = value => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const labelSlots = {
  "Carton inside {0}": ["0"],
  "Carton outside {0}": ["0"],
  "SKU {0} outside {1}": ["1"],
  "usable carton {0}": ["0"],
  "Use a {0} number with at most {1} for {2}.": ["0", "1", "2"],
  "Use a positive whole number for {0}.": ["0"],
  "Row {0} {1} CNY per kg": ["1"],
  "({0}): {1}% at CNY {2}/kg; sweetness factor {3}": ["0", "3"],
  "({0}): {1}% at CNY {2}/kg; sweetness factor {3}; Customer-entered": ["0", "3"],
  "{0}: CNY {1} per finished kg.": ["0"],
  "Indicative USD total: {0} at 1 USD = CNY {1}; {2}.": ["2"],
  "Theoretical sweetness: {0}× sucrose; {1}; linear estimate, not measured performance.": ["1"],
};
const templates = Object.entries(japanese)
  .filter(([key, translated]) => translated !== key && /\{(?:\d+|date)\}/.test(key))
  .sort(([a], [b]) => b.length - a.length)
  .map(([key, translated]) => {
    const keys = [...key.matchAll(/\{(\d+|date)\}/g)].map(match => match[1]);
    return { keys, translated, slots: labelSlots[key] || [], pattern: new RegExp("^" + key.split(/\{(?:\d+|date)\}/).map(escapePattern).join("(.+?)") + "$") };
  });

export function translateJapaneseTool(value) {
  if (typeof value !== "string" || !value.trim()) return value;
  const original = value.trim();
  const key = original.replace(/\s+/g, " ");
  const exact = Object.hasOwn(japanese, key) ? japanese[key] : null;
  if (exact) return value.replace(original, () => exact);
  for (const { keys, translated, slots, pattern } of templates) {
    const match = original.match(pattern);
    if (match) return value.replace(original, () => translated.replace(/\{(\d+|date)\}/g, (_, index) => {
      const captured = match[keys.indexOf(index) + 1];
      return slots.includes(index) && captured.length < original.length ? translateJapaneseTool(captured) : captured;
    }));
  }
  return value;
}
