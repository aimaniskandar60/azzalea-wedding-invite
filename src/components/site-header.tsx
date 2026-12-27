"use client";

import Link from "next/link";
import { useLocale } from "@/components/locale-provider";
import { LOCALE_OPTIONS, LOCALES } from "@/content/locale";
import { uiMessages } from "@/content/ui-messages";

export function SiteHeader() {
  const { locale, setLocale } = useLocale();
  const t = uiMessages[locale];

  const navItems = [
    { href: "#hero", label: t.nav.home },
    { href: "#event-details", label: t.nav.eventDetails },
    { href: "#rsvp", label: t.nav.rsvp },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-soft)] bg-[color:color-mix(in_oklab,var(--bg-soft)_90%,white)]/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link href="#hero" className="text-sm font-semibold tracking-[0.2em] text-[var(--teal-700)]">
          {t.brand}
        </Link>
        <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--text-muted)]">
          <nav aria-label={t.navLabel} className="flex flex-wrap items-center gap-4">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-[var(--blue-700)]">
                {item.label}
              </Link>
            ))}
          </nav>
          <div
            role="group"
            aria-label={t.languageToggleLabel}
            className="inline-flex overflow-hidden rounded-full border border-[var(--border-soft)] text-xs font-semibold"
          >
            {LOCALES.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setLocale(option)}
                aria-pressed={locale === option}
                aria-label={LOCALE_OPTIONS[option].name}
                className={`px-3 py-1 transition ${
                  locale === option ? "bg-[var(--blue-700)] text-white" : "hover:text-[var(--blue-700)]"
                }`}
              >
                {LOCALE_OPTIONS[option].short}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
