import en from './en.json';

// Add more languages here later, e.g. import zh from './zh.json'.
const dictionaries: Record<string, Record<string, string>> = { en };

export function t(key: string, lang = 'en'): string {
  return dictionaries[lang]?.[key] ?? dictionaries.en[key] ?? key;
}
