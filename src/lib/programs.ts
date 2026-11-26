import { COMPETENCY_UNITS } from "./competency-units";

export const COMPETENCY_PDF_HREF = "/unit-kompetensi-kayla-hotel-academy.pdf";
export const COMPETENCY_PDF_LABEL = "Unduh PDF kompetensi semua bidang";

export const COMPETENCY_PROGRAMS = {
  frontOffice: {
    id: "front-office",
    icon: "person",
    title: "Front Office",
    description:
      "Pelajari layanan resepsionis, pengoperasian sistem reservasi, dan penanganan panggilan tamu.",
    units: COMPETENCY_UNITS.frontOffice,
  },
  housekeeping: {
    id: "housekeeping",
    icon: "housekeeping",
    title: "Housekeeping",
    description:
      "Pelajari cara menyiapkan kamar tamu, membersihkan area publik, serta menangani linen dan pakaian tamu.",
    units: COMPETENCY_UNITS.housekeeping,
  },
  kitchen: {
    id: "kitchen",
    icon: "kitchen",
    title: "Kitchen",
    description:
      "Pelajari teknik dasar memasak, keamanan penanganan bahan makanan, serta pembuatan hidangan dan pastry.",
    units: COMPETENCY_UNITS.kitchen,
  },
  foodAndBeverageService: {
    id: "food-and-beverage-service",
    icon: "restaurant",
    title: "Food and Beverage Service",
    description:
      "Pelajari cara menerima pesanan, melayani tamu di meja, serta menyiapkan dan menyajikan minuman.",
    units: COMPETENCY_UNITS.foodAndBeverageService,
  },
  barista: {
    id: "barista",
    icon: "coffee",
    title: "Barista",
    description:
      "Pelajari cara menyiapkan minuman berbasis espresso, menyeduh kopi dengan metode manual brew, dan menjaga kualitas minuman.",
    units: COMPETENCY_UNITS.barista,
  },
} as const;

export type CompetencyProgram = (typeof COMPETENCY_PROGRAMS)[keyof typeof COMPETENCY_PROGRAMS];

export const PROGRAMS = [
  ...Object.values(COMPETENCY_PROGRAMS),
  {
    id: "language",
    icon: "chat",
    title: "Basic English, Japanese, and Korean for Hospitality",
  },
] as const;

export type ProgramIconKey = (typeof PROGRAMS)[number]["icon"];
