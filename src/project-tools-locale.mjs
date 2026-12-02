import { toolsLanguages, toolsPath, translateToolsText } from './sweetener-tools-locale.mjs';
import { projectToolsChinese, projectToolsTraditional } from './project-tools-translations.mjs';
import { sampleComparisonLocales } from './sample-comparison-locales.mjs';

export const projectToolSlugs = ['oem-product-configurator', 'sweetener-sample-comparison', 'carton-packing-planner', 'container-loading-calculator', 'us-nutrition-label-calculator'];
export const sampleComparisonLangTag = code => ({ CN: 'zh-CN', TC: 'zh-Hant', JA: 'ja', AR: 'ar', HE: 'he', ES: 'es', PT: 'pt', RU: 'ru', ID: 'id', FR: 'fr', KO: 'ko' }[code] || 'en');
export const sampleComparisonDir = code => ['AR', 'HE'].includes(code) ? 'rtl' : 'ltr';
export const projectToolLanguage = path => Object.keys(toolsLanguages).find(code => code !== 'EN' && path.startsWith('/' + toolsLanguages[code] + '/')) || 'EN';
export function localToolHref(href, code = 'EN') {
  if (code === 'EN' || typeof href !== 'string') return href;
  if (href === '/') return '/' + toolsLanguages[code] + '/';
  if (href.startsWith('/tools/')) return '/' + toolsLanguages[code] + href;
  if (href.startsWith('/en/')) return '/' + toolsLanguages[code] + href.slice(3);
  return href;
}
const escape = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const patterns = new Map();
function lookupDictionary(value, code, dictionary, fallback) {
  if (typeof value !== 'string' || !value.trim() || !dictionary) return fallback ? fallback(value, code) : value;
  const normalized = value.trim().replace(/\s+/g, ' ');
  if (dictionary[normalized]) return value.replace(value.trim(), dictionary[normalized]);
  const cacheKey = `${code}:${dictionary === projectToolsChinese ? 'cn' : dictionary === projectToolsTraditional ? 'tc' : 'sc'}`;
  if (!patterns.has(cacheKey)) patterns.set(cacheKey, Object.entries(dictionary).filter(([key]) => /\{\d+\}/.test(key)).sort(([a], [b]) => b.length - a.length).map(([key, translated]) => {
    const indexes = [...key.matchAll(/\{(\d+)\}/g)].map(m => m[1]);
    const expression = '^' + key.split(/\{\d+\}/).map(escape).join('(.+?)') + '$';
    return { regex: new RegExp(expression), translated, indexes };
  }));
  for (const {regex, translated, indexes} of patterns.get(cacheKey)) {
    const match = normalized.match(regex);
    if (match) return value.replace(value.trim(), translated.replace(/\{(\d+)\}/g, (_, index) => {
      const captured = match[indexes.indexOf(index) + 1];
      return dictionary[captured] || (captured.length < normalized.length ? lookupDictionary(captured, code, dictionary, fallback) : captured);
    }));
  }
  return fallback ? fallback(value, code) : value;
}
export function translateProjectText(value, code = 'EN') {
  if (code === 'JA') return translateToolsText(value, code);
  if (!['CN', 'TC'].includes(code) || typeof value !== 'string' || !value.trim()) return value;
  const dictionary = code === 'TC' ? projectToolsTraditional : projectToolsChinese;
  return lookupDictionary(value, code, dictionary, translateToolsText);
}
export function translateSampleComparisonText(value, code = 'EN') {
  if (['EN', 'CN', 'TC', 'JA'].includes(code)) return translateProjectText(value, code);
  return lookupDictionary(value, code, sampleComparisonLocales[code]);
}
// Tagged templates translate the labels before inserting values, so customer text is never rewritten.
export function projectTranslator(code = 'EN') {
  return (value, ...values) => {
    if (!Array.isArray(value)) return translateProjectText(value, code);
    const key = value.map((part, index) => part + (index < values.length ? '{' + index + '}' : '')).join('');
    const dictionary = code === 'TC' ? projectToolsTraditional : projectToolsChinese;
    const translated = code === 'JA' ? translateToolsText(key, code) : ['CN', 'TC'].includes(code) ? dictionary[key.trim().replace(/\s+/g, ' ')] : null;
    return (translated ? key.replace(key.trim(), translated) : key).replace(/\{(\d+)\}/g, (_, index) => String(values[Number(index)]));
  };
}
export function sampleComparisonTranslator(code = 'EN') {
  if (['EN', 'CN', 'TC', 'JA'].includes(code)) return projectTranslator(code);
  const dictionary = sampleComparisonLocales[code];
  return (value, ...values) => {
    if (!Array.isArray(value)) return translateSampleComparisonText(value, code);
    const key = value.map((part, index) => part + (index < values.length ? '{' + index + '}' : '')).join('');
    const translated = dictionary?.[key.trim().replace(/\s+/g, ' ')];
    return (translated ? key.replace(key.trim(), translated) : key).replace(/\{(\d+)\}/g, (_, index) => String(values[Number(index)]));
  };
}
const displayKeys = new Set(['title', 'description', 'placeholder', 'text', 'templateTitle', 'panelAddText', 'panelRemoveText', 'completeText', 'pageNextText', 'pagePrevText']);
function localizeQuestionsWith(value, code, key, translate) {
  if (Array.isArray(value)) return value.map(item => key === 'choices' && typeof item === 'string' ? {value:item, text:translate(item, code)} : localizeQuestionsWith(item, code, key, translate));
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([name, child]) => [name, localizeQuestionsWith(child, code, name, translate)]));
  return displayKeys.has(key) ? translate(value, code) : value;
}
export function localizeToolQuestions(value, code, key = '') {
  if (!['CN', 'TC', 'JA'].includes(code)) return value;
  return localizeQuestionsWith(value, code, key, translateProjectText);
}
export function localizeSampleQuestions(value, code, key = '') {
  if (code === 'EN' || !(['CN', 'TC', 'JA'].includes(code) || sampleComparisonLocales[code])) return value;
  return localizeQuestionsWith(value, code, key, translateSampleComparisonText);
}
