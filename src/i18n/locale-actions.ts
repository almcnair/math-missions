"use server";

// Cookie-based locale persistence — the "simple toggle" approach (decision
// locked in 2026-11-28): no account sync, no URL-prefixed routing. A
// student's language choice lives in a cookie on this device only. If they
// log in on a different device/browser, it defaults back to English until
// they toggle again there too.
//
// A "use server" file may only export async functions — constants/types
// live in ./locale.ts instead, imported here.

import { cookies } from "next/headers";
import { COOKIE_NAME, defaultLocale, isLocale, type Locale } from "./locale";

export async function getUserLocale(): Promise<Locale> {
  const store = await cookies();
  const value = store.get(COOKIE_NAME)?.value;
  return isLocale(value) ? value : defaultLocale;
}

export async function setUserLocale(locale: Locale): Promise<void> {
  const store = await cookies();
  // 1 year, readable by client JS isn't needed — this is read server-side
  // only, so httpOnly is fine and slightly safer.
  store.set(COOKIE_NAME, locale, {
    maxAge: 60 * 60 * 24 * 365,
    path: "/",
    sameSite: "lax",
  });
}
