import type { Localized } from "@/content/locale";

export type GuestCodeEntry = {
  displayName: Localized<string>;
};

// TODO: Replace these sample entries with your real guest list.
const guestCodeDirectory: Record<string, GuestCodeEntry> = {
  AZZA01: { displayName: { en: "Azzalea's Family", ms: "Keluarga Azzalea" } },
  AIMN01: { displayName: { en: "Aiman's Family", ms: "Keluarga Aiman" } },
};

export function resolveGuestByCode(rawCode: string | null): GuestCodeEntry | null {
  if (!rawCode) {
    return null;
  }

  const normalizedCode = rawCode.trim().toUpperCase();

  if (!normalizedCode) {
    return null;
  }

  return guestCodeDirectory[normalizedCode] ?? null;
}
