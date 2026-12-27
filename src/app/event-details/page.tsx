"use client";

import { EventCard } from "@/components/event-card";
import { useLocale } from "@/components/locale-provider";
import { PageShell } from "@/components/page-shell";
import { siteContent } from "@/content/site-content";
import { uiMessages } from "@/content/ui-messages";

export default function EventDetailsPage() {
  const { locale } = useLocale();
  const t = uiMessages[locale];

  return (
    <PageShell title={t.eventDetails} intro={t.eventDetailsIntro}>
      <div className="grid gap-6 lg:grid-cols-2">
        {siteContent.events.map((event) => (
          <EventCard key={event.title.en} event={event} />
        ))}
      </div>
    </PageShell>
  );
}
