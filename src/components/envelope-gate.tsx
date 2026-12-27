"use client";

import { uiMessages } from "@/content/ui-messages";

// The envelope always opens in Bahasa Melayu, before the language toggle is visible.
const t = uiMessages.ms;

type EnvelopeGateProps = {
  isOpening: boolean;
  onOpen: () => void;
  guestName: string;
};

export function EnvelopeGate({ isOpening, onOpen, guestName }: EnvelopeGateProps) {
  return (
    <section
      className={`envelope-screen ${isOpening ? "is-opening" : ""}`}
      aria-label={t.envelopeLabel}
    >
      <div className="envelope-stage">
        <div className="envelope-glow" aria-hidden="true" />

        <div className={`envelope-shell ${isOpening ? "is-opening" : ""}`} aria-hidden="true">
          <div className="envelope-back" />
          <div className="envelope-letter">
            <h2 className="envelope-letter-title">{guestName}</h2>
          </div>
          <div className="envelope-flap" />
        </div>

        <div className="envelope-cta-wrap">
          <button type="button" className="envelope-open-btn" onClick={onOpen} disabled={isOpening}>
            {isOpening ? t.opening : t.openEnvelope}
          </button>
        </div>
      </div>
    </section>
  );
}
