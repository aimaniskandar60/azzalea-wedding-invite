"use client";

import Link from "next/link";
import { useLocale } from "@/components/locale-provider";
import { PageShell } from "@/components/page-shell";
import { siteContent } from "@/content/site-content";
import { uiMessages } from "@/content/ui-messages";

export default function ConfirmationPage() {
  const { locale } = useLocale();
  const t = uiMessages[locale];
  const primaryContact = siteContent.contacts[0];

  return (
    <PageShell title={t.thankYouTitle} intro={t.thankYouIntro}>
      <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
        <p className="text-stone-700">
          {t.rsvpSubmittedNote}
          {primaryContact
            ? (
                <>
                  {" "}
                  {t.contactIntro}{" "}
                  <strong className="text-stone-900">{primaryContact.name}</strong> {t.contactJoin}{" "}
                  <strong className="text-stone-900">{primaryContact.phone}</strong>.
                </>
              )
            : null}
        </p>
        <p className="mt-4">
          <Link href="/" className="font-medium text-stone-900 underline underline-offset-4">
            {t.returnHome}
          </Link>
        </p>
      </section>
    </PageShell>
  );
}
