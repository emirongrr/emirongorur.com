import { createInstance } from "i18next";
import resourcesToBackend from "i18next-resources-to-backend";
import { getOptions } from "./settings";

export async function useTranslation(lng: string, ns: string | string[]) {
  // Pages render in parallel, so each call gets its own instance.
  const i18n = createInstance();
  await i18n
    .use(
      resourcesToBackend(
        (language: string, namespace: string) =>
          import(`./locales/${language}/${namespace}.json`),
      ),
    )
    .init(getOptions(lng, ns));
  return { i18n };
}
