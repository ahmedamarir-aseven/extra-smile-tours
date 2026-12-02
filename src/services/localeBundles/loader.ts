import type { LanguageCode } from "../translations";
import type { LocaleContentBundle } from "./types";

const loadedBundles: Partial<Record<LanguageCode, LocaleContentBundle>> = {};
const inFlightLoads: Partial<Record<LanguageCode, Promise<LocaleContentBundle | undefined>>> = {};

export function getLoadedLocaleBundle(lang: LanguageCode): LocaleContentBundle | undefined {
  if (lang === "EN") return undefined;
  return loadedBundles[lang];
}

export async function ensureLocaleLoaded(
  lang: LanguageCode,
): Promise<LocaleContentBundle | undefined> {
  if (lang === "EN") return undefined;
  if (loadedBundles[lang]) return loadedBundles[lang];

  if (!inFlightLoads[lang]) {
    let loader: () => Promise<{ default: LocaleContentBundle }>;
    switch (lang) {
      case "FR":
        loader = () => import("./FR");
        break;
      case "ES":
        loader = () => import("./ES");
        break;
      case "AR":
        loader = () => import("./AR");
        break;
      default:
        return undefined;
    }

    inFlightLoads[lang] = loader().then((mod) => {
      const bundle = mod.default;
      loadedBundles[lang] = bundle;
      return bundle;
    });
  }

  return inFlightLoads[lang];
}
