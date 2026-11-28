// LanguageToggle — EN/ES switch for the student-facing app.
//
// Phase 1 (infrastructure) scope: students only, simple device-local
// toggle (cookie, no account sync — see MM_LOCALE in src/i18n/locale.ts).
// Mount wherever the student chrome lives; currently wired into
// StudentNav so it covers /camp, /bridge, and /play/[id] in one shot.
//
// Calling the setUserLocale server action from a transition is the
// official next-intl pattern for cookie-based (non-routed) locale
// switching — it revalidates the current route's Server Components with
// the new locale without a full page reload.

"use client";

import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import type { Locale } from "@/i18n/locale";
import { setUserLocale } from "@/i18n/locale-actions";

export function LanguageToggle() {
  const t = useTranslations("nav");
  const locale = useLocale() as Locale;
  const [isPending, startTransition] = useTransition();

  function onSelect(next: Locale) {
    if (next === locale || isPending) return;
    startTransition(() => {
      setUserLocale(next);
    });
  }

  return (
    <div
      className="flex items-center gap-1 rounded-md border border-border-mid/50 p-0.5"
      role="group"
      aria-label={t("languageLabel")}
    >
      {(["en", "es"] as const).map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => onSelect(code)}
            disabled={isPending}
            aria-pressed={active}
            className={[
              "px-2 py-1 rounded font-mono text-[10px] tracking-widest transition-colors disabled:opacity-60",
              active
                ? "bg-accent-cyan/15 text-accent-cyan"
                : "text-text-dim hover:text-text-bright",
            ].join(" ")}
          >
            {code.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
