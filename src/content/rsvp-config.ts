const formId = "1FAIpQLSfJ8JEkst8r0qs3oql7weGsh84D29gIOojqqj-xqGIADHBicg";
const formViewUrl = `https://docs.google.com/forms/d/e/${formId}/viewform`;

export const rsvpConfig = {
  formId,
  formViewUrl,
  entries: {
    guestName: "1498135098",
    attendance: "877086558",
    guests: "1424661284",
    wishes: "971786364"
  },
  defaults: {
    guestName: "",
    attendance: "Yes",
    guests: "1",
    wishes: "",
  },
  guidance: {
    deadline: {
      en: "September 15, 2026",
      ms: "15 September 2026",
    },
    notes: {
      en: [
        "If the form does not load, use the direct RSVP link below.",
        "If you have urgent updates after submitting, contact the family directly.",
      ],
      ms: [
        "Jika borang tidak dapat dimuatkan, gunakan pautan RSVP terus di bawah.",
        "Jika anda mempunyai kemaskini segera selepas menghantar, sila hubungi keluarga secara terus.",
      ],
    },
  },
} as const;