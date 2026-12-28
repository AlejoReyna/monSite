export const LANGUAGES = ["en", "es"] as const;
export type Language = (typeof LANGUAGES)[number];

/** The fallback when nothing says where a visitor is, such as local development. */
export const DEFAULT_LANGUAGE: Language = "es";

/** The cookie that remembers a visitor's explicit choice; server renders read it, so there is no flash. */
export const LANGUAGE_COOKIE = "app_lang";

/** Vercel sets this header from the visitor's IP (ISO 3166-1 alpha-2). The site never reads the IP itself. */
export const COUNTRY_HEADER = "x-vercel-ip-country";

/** Countries and territories where Spanish is official or the main language. */
const SPANISH_SPEAKING_COUNTRIES: ReadonlySet<string> = new Set([
  "AR", "BO", "CL", "CO", "CR", "CU", "DO", "EC", "ES", "GQ", "GT",
  "HN", "MX", "NI", "PA", "PE", "PR", "PY", "SV", "UY", "VE",
]);

export function isLanguage(value: unknown): value is Language {
  return value === "en" || value === "es";
}

export function resolveLanguage(value: unknown): Language {
  return isLanguage(value) ? value : DEFAULT_LANGUAGE;
}

/** Spanish in Spanish-speaking countries, English everywhere else. */
export function languageForCountry(country: string | null | undefined): Language {
  const code = country?.trim().toUpperCase();
  if (!code) return DEFAULT_LANGUAGE;
  return SPANISH_SPEAKING_COUNTRIES.has(code) ? "es" : "en";
}

/** A language the visitor picked always wins over the one their country suggests. */
export function languageForVisitor(chosen: unknown, country: string | null | undefined): Language {
  return isLanguage(chosen) ? chosen : languageForCountry(country);
}
