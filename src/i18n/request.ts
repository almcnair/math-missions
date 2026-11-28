import { getRequestConfig } from "next-intl/server";
import { getUserLocale } from "./locale-actions";

// "Without i18n routing" setup — no /en or /es URL prefixes. Routes stay
// exactly as they are (/camp, /bridge, /play/[id], etc.); the locale is
// resolved per-request from the MM_LOCALE cookie set by LanguageToggle.
export default getRequestConfig(async () => {
  const locale = await getUserLocale();
  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
