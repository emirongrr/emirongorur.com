import { notFound } from "next/navigation";
import { isLocale, type Locale } from "./site";

/** The language in the address, or a 404 for anything else. */
export function getLocale(value: string): Locale {
  if (!isLocale(value)) notFound();
  return value;
}
