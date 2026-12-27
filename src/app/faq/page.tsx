"use client";

import { useLocale } from "@/components/locale-provider";
import { PageShell } from "@/components/page-shell";
import { uiMessages } from "@/content/ui-messages";

export default function FaqPage() {
  const { locale } = useLocale();
  const t = uiMessages[locale];

  return (
    <PageShell title={t.faqTitle} intro={t.faqIntro}>
      <article className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-stone-900">{t.planningNotesTitle}</h2>
        <p className="mt-2 text-stone-700">{t.planningNotesBody}</p>
      </article>
    </PageShell>
  );
}
