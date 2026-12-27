"use client";

import { FormEvent, useId, useState } from "react";
import { useLocale } from "@/components/locale-provider";
import { uiMessages } from "@/content/ui-messages";

type AttendanceValue = "Yes" | "No";

type RsvpFormProps = {
  formId: string;
  guestNameEntryId: string;
  attendanceEntryId: string;
  guestsEntryId: string;
  wishesEntryId: string;
  defaultGuestName?: string;
  defaultAttendance?: AttendanceValue;
  defaultGuests?: string;
  defaultWishes?: string;
};

type SubmitState = "idle" | "submitting" | "success" | "error";

type SubmissionSummaryProps = {
  attendance: AttendanceValue;
  guestName: string;
};

function SubmissionSummary({ attendance, guestName }: SubmissionSummaryProps) {
  const { locale } = useLocale();
  const t = uiMessages[locale];
  const safeGuestName = guestName.trim() || t.dearGuest;

  if (attendance === "Yes") {
    return (
      <section
        className="rounded-2xl border border-[var(--teal-200)] bg-[var(--teal-50)] p-6 shadow-sm sm:p-8"
        role="status"
        aria-live="polite"
      >
        <p className="text-sm uppercase tracking-[0.16em] text-[var(--teal-700)]">{t.rsvpReceived}</p>
        <h3 className="mt-2 text-2xl font-semibold text-[var(--teal-700)]">{t.attendingHeading(safeGuestName)}</h3>
        <p className="mt-3 text-[var(--teal-700)]">
          {t.attendingBody}
        </p>
      </section>
    );
  }

  return (
    <section
      className="rounded-2xl border border-[var(--blue-200)] bg-[var(--blue-50)] p-6 shadow-sm sm:p-8"
      role="status"
      aria-live="polite"
    >
      <p className="text-sm uppercase tracking-[0.16em] text-[var(--blue-700)]">{t.rsvpReceived}</p>
      <h3 className="mt-2 text-2xl font-semibold text-[var(--blue-700)]">{t.declinedHeading(safeGuestName)}</h3>
      <p className="mt-3 text-[var(--blue-700)]">
        {t.declinedBody}
      </p>
    </section>
  );
}

export function RsvpForm({
  formId,
  guestNameEntryId,
  attendanceEntryId,
  guestsEntryId,
  wishesEntryId,
  defaultGuestName = "",
  defaultAttendance = "Yes",
  defaultGuests = "1",
  defaultWishes = "",
}: RsvpFormProps) {
  const { locale } = useLocale();
  const t = uiMessages[locale];
  const frameName = `google-form-submit-${useId()}`;
  const submissionUrl = `https://docs.google.com/forms/d/e/${formId}/formResponse`;
  const [guestName, setGuestName] = useState(defaultGuestName);
  const [attendance, setAttendance] = useState<AttendanceValue>(defaultAttendance);
  const [guests, setGuests] = useState(defaultGuests);
  const [wishes, setWishes] = useState(defaultWishes);
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [submittedAttendance, setSubmittedAttendance] = useState<AttendanceValue | null>(null);
  const [submittedGuestName, setSubmittedGuestName] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    setSubmitState("submitting");

    if (!guestName.trim() || (attendance === "Yes" && !guests.trim())) {
      event.preventDefault();
      setSubmitState("error");
      setSubmittedAttendance(null);
      setSubmittedGuestName("");
      return;
    }

    setSubmittedAttendance(attendance);
    setSubmittedGuestName(guestName);
  }

  function handleSubmissionFrameLoad() {
    if (submitState === "submitting") {
      setSubmitState("success");
    }
  }

  if (submitState === "success" && submittedAttendance) {
    return <SubmissionSummary attendance={submittedAttendance} guestName={submittedGuestName} />;
  }

  return (
    <>
      <iframe name={frameName} title={t.submissionFrameTitle} className="hidden" onLoad={handleSubmissionFrameLoad} />
      <form
        action={submissionUrl}
        method="POST"
        target={frameName}
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl border border-[var(--border-soft)] bg-[var(--surface)] p-6 shadow-sm sm:p-8"
      >
        <div>
          <label htmlFor="guest-name" className="text-sm uppercase tracking-[0.16em] text-[var(--text-muted)]">
            {t.guestName}
          </label>
          <input
            id="guest-name"
            name={`entry.${guestNameEntryId}`}
            type="text"
            required
            value={guestName}
            onChange={(event) => {
              setGuestName(event.target.value);
              if (submitState === "error") {
                setSubmitState("idle");
              }
            }}
            placeholder={t.guestNamePlaceholder}
            className="mt-3 w-full rounded-xl border border-[var(--border-soft)] bg-white px-4 py-3 text-[var(--text-strong)] outline-none ring-[var(--blue-200)] transition focus:ring"
          />
        </div>

        <div>
          <p className="text-sm uppercase tracking-[0.16em] text-[var(--text-muted)]">{t.attendanceQuestion}</p>
          <fieldset className="mt-3 flex flex-wrap gap-3" aria-label={t.attendanceGroupLabel}>
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--teal-200)] bg-[var(--teal-50)] px-4 py-2 text-sm text-[var(--teal-700)]">
              <input
                type="radio"
                name={`entry.${attendanceEntryId}`}
                value="Yes"
                checked={attendance === "Yes"}
                onChange={() => {
                  setAttendance("Yes");
                  if (submitState === "error") {
                    setSubmitState("idle");
                  }
                }}
                className="h-4 w-4 accent-[var(--teal-700)]"
                required
              />
              {t.yes}
            </label>
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--blue-200)] bg-[var(--blue-50)] px-4 py-2 text-sm text-[var(--blue-700)]">
              <input
                type="radio"
                name={`entry.${attendanceEntryId}`}
                value="No"
                checked={attendance === "No"}
                onChange={() => {
                  setAttendance("No");
                  if (submitState === "error") {
                    setSubmitState("idle");
                  }
                }}
                className="h-4 w-4 accent-[var(--blue-700)]"
                required
              />
              {t.no}
            </label>
          </fieldset>
        </div>

        {attendance === "Yes" ? (
          <div>
            <label htmlFor="guest-count" className="text-sm uppercase tracking-[0.16em] text-[var(--text-muted)]">
              {t.numberOfGuests}
            </label>
            <input
              id="guest-count"
              name={`entry.${guestsEntryId}`}
              type="number"
              min={0}
              max={20}
              required
              value={guests}
              onChange={(event) => {
                setGuests(event.target.value);
                if (submitState === "error") {
                  setSubmitState("idle");
                }
              }}
              className="mt-3 w-full rounded-xl border border-[var(--border-soft)] bg-white px-4 py-3 text-[var(--text-strong)] outline-none ring-[var(--blue-200)] transition focus:ring"
            />
          </div>
        ) : (
          <input type="hidden" name={`entry.${guestsEntryId}`} value="0" />
        )}

        <div>
          <label htmlFor="guest-wishes" className="text-sm uppercase tracking-[0.16em] text-[var(--text-muted)]">
            {t.wishesLabel}
          </label>
          <textarea
            id="guest-wishes"
            name={`entry.${wishesEntryId}`}
            rows={4}
            value={wishes}
            onChange={(event) => {
              setWishes(event.target.value);
              if (submitState === "error") {
                setSubmitState("idle");
              }
            }}
            placeholder={t.wishesPlaceholder}
            className="mt-3 w-full rounded-xl border border-[var(--border-soft)] bg-white px-4 py-3 text-[var(--text-strong)] outline-none ring-[var(--blue-200)] transition focus:ring"
          />
        </div>

        <div className="pt-1">
          <button
            type="submit"
            disabled={submitState === "submitting"}
            className="inline-flex items-center justify-center rounded-full bg-[var(--blue-700)] px-6 py-3 text-sm font-medium text-white transition hover:bg-[var(--blue-500)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitState === "submitting" ? t.submitting : t.submitRsvp}
          </button>
        </div>

        {submitState === "error" ? (
          <p className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700" role="alert">
            {t.submitError}
          </p>
        ) : null}
      </form>
    </>
  );
}