import { packageRecords } from "@/data/packages";
import type { TherapyCatalogEntry, TherapyCategory, TherapyDetail } from "@/types/services";

// Confirm the supplied prices and catalog wording with the clinic before launch.
const therapyDetails = {
  ayurvedicMassage: { name: "Ayurvedic Massage", slug: "ayurvedic-massage", price: "Rs. 1,200" },
  massageWithHerbalSteam: {
    name: "Ayurvedic Massage + Herbal Steam",
    slug: "ayurvedic-massage-herbal-steam",
    price: "Rs. 1,500",
  },
  potliMassage: {
    name: "Potli Massage Therapy",
    catalogName: "Potli Massage Therapy (Whole-body)",
    slug: "potli-massage-therapy",
    price: "Rs. 2,000",
  },
  ayurvedicFacial: { name: "Ayurvedic Facial", slug: "ayurvedic-facial", price: "Rs. 1,500" },
  acupuncture: { name: "Acupuncture", slug: "acupuncture", price: "Rs. 500" },
  detoxFootSpa: { name: "Detox Foot Spa", slug: "detox-foot-spa", price: "Rs. 300" },
} as const satisfies Record<string, TherapyDetail>;

// Insertion order matches the homepage and the existing detail routes.
export const featuredTherapies = Object.values(therapyDetails);

function catalogEntry(therapy: TherapyDetail): TherapyCatalogEntry {
  return {
    id: therapy.slug,
    name: therapy.catalogName ?? therapy.name,
    price: therapy.price,
    slug: therapy.slug,
  };
}

export const therapyCategories: readonly TherapyCategory[] = [
  {
    id: "massage-body",
    title: "Massage & Body Therapies",
    services: [
      catalogEntry(therapyDetails.ayurvedicMassage),
      { id: "massageWithTherapy", name: "Ayurvedic Massage with Therapy (Cupping, Tens)", price: "Rs. 1,500" },
      catalogEntry(therapyDetails.potliMassage),
    ],
  },
  {
    id: "steam-sauna",
    title: "Steam & Sauna",
    services: [
      { id: "singleHerbalSteam", name: "Single Herbal Steam", price: "Rs. 500" },
      { id: "singleSaunaSteam", name: "Sauna/Steam (Single)", price: "Rs. 800" },
      { id: "groupSaunaSteam", name: "Sauna/Steam (Group)", price: "Rs. 500" },
    ],
  },
  {
    id: "combinations",
    title: "Combination Treatments",
    services: [
      catalogEntry(therapyDetails.massageWithHerbalSteam),
      {
        id: packageRecords.massageWithSaunaSteam.slug,
        name: packageRecords.massageWithSaunaSteam.name,
        price: packageRecords.massageWithSaunaSteam.price,
      },
      { id: "headMassageShiroDhara", name: "Head Massage + Shiro-Dhara", price: "Rs. 700" },
      { id: "bastiCombination", name: "Basti + Tens/Cupping + Whole-body + Steam", price: "Rs. 2,000" },
    ],
  },
  {
    id: "multi-day",
    title: "Multi-Day Plans",
    services: [
      {
        id: packageRecords.shiroDhara.slug,
        name: "Shiro-Dhara (7 days package)",
        price: packageRecords.shiroDhara.price,
      },
      {
        id: packageRecords.matraBasti.slug,
        name: "Matra Basti (One week)",
        price: packageRecords.matraBasti.price,
      },
    ],
  },
  {
    id: "specialty",
    title: "Specialty Care",
    services: [
      catalogEntry(therapyDetails.ayurvedicFacial),
      catalogEntry(therapyDetails.acupuncture),
      { id: "leechTherapy", name: "Leech Therapy", price: "Rs. 500" },
      { id: "kothiMusaKhil", name: "Kothi/Musa/Khil", price: "Rs. 500" },
      catalogEntry(therapyDetails.detoxFootSpa),
    ],
  },
];
