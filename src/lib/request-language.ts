import { cookies, headers } from "next/headers";
import { COUNTRY_HEADER, LANGUAGE_COOKIE, languageForVisitor } from "./language";
import { translateText, translateContent } from "./locale-copy";

export async function getRequestLanguage() {
  const [cookieStore, requestHeaders] = await Promise.all([cookies(), headers()]);
  return languageForVisitor(cookieStore.get(LANGUAGE_COOKIE)?.value, requestHeaders.get(COUNTRY_HEADER));
}

export async function getCopy() {
  const language = await getRequestLanguage();
  return (text: string) => translateText(text, language);
}

export async function localizeMetadata<T>(metadata: T): Promise<T> {
  return translateContent(metadata, await getRequestLanguage());
}
