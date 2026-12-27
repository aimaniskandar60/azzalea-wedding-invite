"use client";

import Link from "next/link";
import { useLocale } from "@/components/locale-provider";
import { PageShell } from "@/components/page-shell";
import { RsvpForm } from "@/components/rsvp-form";
import { rsvpConfig } from "@/content/rsvp-config";
import { uiMessages } from "@/content/ui-messages";

export default function RsvpPage() {
  const { locale } = useLocale();
  const t = uiMessages[locale];

  return (
    <PageShell title={t.rsvp} intro={t.rsvpPageIntro}>
      <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-stone-900">{t.importantNotes}</h2>
        <p className="mt-2 text-sm text-stone-700">{t.deadlineLabel(rsvpConfig.guidance.deadline[locale])}</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-stone-700">
          {rsvpConfig.guidance.notes[locale].map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </section>

      <section className="mt-6">
        <RsvpForm
          formId={rsvpConfig.formId}
          guestNameEntryId={rsvpConfig.entries.guestName}
          attendanceEntryId={rsvpConfig.entries.attendance}
          guestsEntryId={rsvpConfig.entries.guests}
          wishesEntryId={rsvpConfig.entries.wishes}
          defaultGuestName={rsvpConfig.defaults.guestName}
          defaultAttendance={rsvpConfig.defaults.attendance}
          defaultGuests={rsvpConfig.defaults.guests}
          defaultWishes={rsvpConfig.defaults.wishes}
        />
      </section>

      <section className="mt-6 rounded-2xl border border-dashed border-stone-300 bg-stone-50 p-5 text-sm text-stone-700">
        <p className="font-medium text-stone-900">{t.formTroubleTitle}</p>
        <p className="mt-2">
          <Link
            href={rsvpConfig.formViewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-stone-900 underline underline-offset-4"
          >
            {t.openFormInNewTab}
          </Link>
        </p>
      </section>
    </PageShell>
  );
}
