export const languages = ["de", "hr", "vi"] as const;
export type Lang = (typeof languages)[number];

export const ui = {
  de: {
    subtitle: "Wir heiraten",
    date: "15. Dezember 2026",
    days: "Tage",
    hours: "Stunden",
    minutes: "Minuten",
    seconds: "Sekunden",
    names: "Kim & Gabrijel"
  },
  hr: {
    subtitle: "Vjenčavamo se",
    date: "15. prosinca 2026.",
    days: "Dana",
    hours: "Sati",
    minutes: "Minuta",
    seconds: "Sekundi",
    names: "Kim & Gabrijel"
  },
  vi: {
    subtitle: "Chúng tôi sắp kết hôn",
    date: "Ngày 15 tháng 12 năm 2026",
    days: "Ngày",
    hours: "Giờ",
    minutes: "Phút",
    seconds: "Giây",
    names: "Kim Dung & Gabrijel"
  },
};