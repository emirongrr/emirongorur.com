import en from "../dictionaries/en.json";
import tr from "../dictionaries/tr.json";
import type { Locale } from "./site";

export type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = { en, tr };

export const getDictionary = (locale: Locale) => dictionaries[locale];
