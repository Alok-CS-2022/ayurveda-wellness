export const baseURL = process.env.TEST_BASE_URL ?? "http://127.0.0.1:3128";

export const therapies = [
  ["ayurvedic-massage", "Ayurvedic Massage", "1,200"],
  ["ayurvedic-massage-herbal-steam", "Ayurvedic Massage + Herbal Steam", "1,500"],
  ["potli-massage-therapy", "Potli Massage Therapy", "2,000"],
  ["ayurvedic-facial", "Ayurvedic Facial", "1,500"],
  ["acupuncture", "Acupuncture", "500"],
  ["detox-foot-spa", "Detox Foot Spa", "300"],
];

export const packages = [
  ["shiro-dhara-seven-day", "Shiro-Dhara", "8,500"],
  ["matra-basti-one-week", "Matra Basti", "7,500"],
  ["ayurvedic-massage-sauna-steam", "Ayurvedic Massage + Sauna/Steam", "1,700"],
];

export const details = [
  ...therapies.map(([slug, name, price]) => ["/services/therapies/" + slug, name, price]),
  ...packages.map(([slug, name, price]) => ["/services/packages/" + slug, name, price]),
];

export const published = ["/", "/about", "/membership", "/services/therapies",
  "/services/packages", ...details.map(([path]) => path)];
