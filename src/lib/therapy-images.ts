const therapyImages: Record<string, string> = {
  "ayurvedic-massage": "ayurvedic-massage.png",
  "massageWithTherapy": "massage-with-therapy.png",
  "potli-massage-therapy": "potli-massage-therapy.png",
  "singleHerbalSteam": "single-herbal-steam.png",
  "singleSaunaSteam": "single-sauna-steam.png",
  "groupSaunaSteam": "group-sauna-steam.png",
  "ayurvedic-massage-herbal-steam": "ayurvedic-massage-herbal-steam.png",
  "ayurvedic-massage-sauna-steam": "massage-sauna-steam.png",
  "headMassageShiroDhara": "head-massage-shirodhara.png",
  "bastiCombination": "basti-combination.png",
  "shiro-dhara-seven-day": "shirodhara-seven-days.png",
  "matra-basti-one-week": "matra-basti-one-week.png",
  "ayurvedic-facial": "ayurvedic-facial.png",
  "acupuncture": "acupuncture.png",
  "leechTherapy": "leech-therapy.png",
  "kothiMusaKhil": "kothi-musa-khil.png",
  "detox-foot-spa": "detox-foot-spa.png",
};

export function therapyImage(id: string): string {
  return `/images/therapies/${therapyImages[id] ?? "ayurvedic-massage.png"}`;
}
