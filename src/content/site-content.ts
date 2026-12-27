import type { Localized } from "@/content/locale";

export type EventScheduleItem = {
  label: Localized<string>;
  time: Localized<string>;
};

export type EventDetails = {
  title: Localized<string>;
  date: Localized<string>;
  venue: Localized<string>;
  address: Localized<string>;
  mapsUrl: string;
  calendarUrl?: Localized<string>;
  schedule: EventScheduleItem[];
};

export type SiteContent = {
  couple: {
    bride: {
      name: string;
      relationLabel: "daughter of" | "son of";
      parents: string;
    };
    groom: {
      name: string;
      relationLabel: "daughter of" | "son of";
      parents: string;
    };
  };
  introLine: Localized<string>;
  tagline: Localized<string>;
  rsvpDeadline: Localized<string>;
  contacts: {
    name: string;
    phone: string;
    email?: string;
  }[];
  events: EventDetails[];
};

export const siteContent: SiteContent = {
  couple: {
    bride: {
      name: "Noorazzalea binti Gazali",
      relationLabel: "daughter of",
      parents: "Gazali bin Abdul Rahman & Noorshida binti Hashim",
    },
    groom: {
      name: "Aiman Iskandar bin Murhiz",
      relationLabel: "son of",
      parents: "Murhiz bin Mohd Nor & Anita binti Osman",
    },
  },
  introLine: {
    en: "With gratitude to Allah S.W.T., we invite you to the wedding of our daughter",
    ms: "Dengan penuh kesyukuran kepada Allah S.W.T., kami menjemput anda ke majlis perkahwinan puteri kami",
  },
  tagline: {
    en: "Join us for a day of love, celebration, and togetherness.",
    ms: "Sertai kami dalam hari penuh kasih sayang, keraian, dan kebersamaan.",
  },
  rsvpDeadline: {
    en: "TBD",
    ms: "Akan dimaklumkan",
  },
  contacts: [
    {
      name: "Contact Person 1",
      phone: "+60 1111 1111",
      email: "contact1@example.com",
    },
    {
      name: "Contact Person 2",
      phone: "+60 1222 2222",
      email: "contact2@example.com",
    },
    {
      name: "Contact Person 3",
      phone: "+60 1333 3333",
      email: "contact3@example.com",
    },
    {
      name: "Contact Person 4",
      phone: "+60 1444 4444",
      email: "contact4@example.com",
    },
  ],
  events: [
    {
      title: {
        en: "Wedding Ceremony",
        ms: "Majlis Perkahwinan",
      },
      date: {
        en: "10 September 2028",
        ms: "10 September 2028",
      },
      venue: {
        en: "Wedding Venue",
        ms: "Tempat Majlis",
      },
      address: {
        en: "TBD",
        ms: "Akan dimaklumkan",
      },
      mapsUrl: "https://maps.app.goo.gl/ecjsDFn1GK29a12s8",
      calendarUrl: {
        en: "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Wedding+-+Azzalea+%26+Aiman&dates=20280908T030000Z/20280908T050000Z&details=Join+us+to+celebrate+our+Nikah.&location=9,+Jalan+Rimba+Riang+9/2,+Kota+Damansara,+47810+Petaling+Jaya,+Selangor&sf=true&output=xml",
        ms: "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Majlis+Akad+Nikah+-+Azzalea+%26+Aiman&dates=20280908T030000Z/20280908T050000Z&details=Sertai+kami+meraikan+Nikah+kami.&location=9,+Jalan+Rimba+Riang+9/2,+Kota+Damansara,+47810+Petaling+Jaya,+Selangor&sf=true&output=xml",
      },
      schedule: [
        {
          label: { en: "Guest Arrival", ms: "Ketibaan Tetamu" },
          time: { en: "10:30 AM", ms: "10:30 pagi" },
        },
        {
          label: { en: "Bride and Groom Arrival", ms: "Ketibaan Pengantin" },
          time: { en: "12:00 PM", ms: "12:00 tengah hari" },
        },
        {
          label: { en: "End of Ceremony", ms: "Tamat Majlis" },
          time: { en: "4:00 PM", ms: "4:00 petang" },
        },
      ],
    },
  ],
};
