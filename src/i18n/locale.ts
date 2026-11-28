// Locale constants + type — plain module, importable from both server
// actions and client components. Kept separate from locale-actions.ts
// because a "use server" file may only export async functions; mixing in
// plain constants there silently invalidates the whole module (learned
// the hard way via a Turbopack build failure, 2026-11-28).

export const COOKIE_NAME = "MM_LOCALE";
export const defaultLocale = "en" as const;
export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string | undefined): value is Locale {
  return value === "en" || value === "es";
}
