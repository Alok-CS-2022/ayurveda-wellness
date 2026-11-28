import type { TreatmentPackage } from "@/types/services";

// Confirm the supplied prices and offering details with the clinic before launch.
export const packageRecords = {
  shiroDhara: {
    slug: "shiro-dhara-seven-day",
    name: "Shiro-Dhara",
    type: "Package",
    duration: "7 days",
    price: "Rs. 8,500",
    variant: "7-Day Package",
    homeDescription:
      "Shiro-Dhara offered as a seven-day package. Please enquire for scheduling and for what each visit involves.",
    catalogDescription:
      "A seven-day Shiro-Dhara package. Please contact the centre for further details about the treatment plan.",
    summary:
      "Shiro-Dhara is offered at our centre as a seven-day package. The centre can share more details about how it is arranged on inquiry.",
  },
  matraBasti: {
    slug: "matra-basti-one-week",
    name: "Matra Basti",
    type: "Package",
    duration: "One week",
    price: "Rs. 7,500",
    variant: "One Week",
    homeDescription:
      "Matra Basti offered as a one-week plan. Please enquire for details on how the course is arranged.",
    catalogDescription:
      "A one-week Matra Basti plan. The centre can provide details about the treatment arrangements on inquiry.",
    summary:
      "Matra Basti is offered at our centre as a one-week package. The centre can share more details about how it is arranged on inquiry.",
  },
  massageWithSaunaSteam: {
    slug: "ayurvedic-massage-sauna-steam",
    name: "Ayurvedic Massage + Sauna/Steam",
    type: "Combination",
    duration: "Not specified",
    price: "Rs. 1,700",
    homeDescription:
      "Ayurvedic massage paired with sauna or steam, offered as a single combination treatment rather than a multi-day plan.",
    catalogDescription:
      "An offering that combines Ayurvedic massage with sauna or steam. Contact the centre for details.",
    summary:
      "Ayurvedic massage combined with sauna or steam, offered as a single combination treatment. The centre can share more details on inquiry.",
  },
} as const satisfies Record<string, TreatmentPackage>;

export const packages: readonly TreatmentPackage[] = Object.values(packageRecords);
