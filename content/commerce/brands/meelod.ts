import type { Brand } from "@/types/commerce";

const publishedAt = "2026-09-28";
const recallCheckedAt = "2026-09-28";
const sourcesCheckedAt = "2026-12-29";
const comparisonUrl = "https://meelod.com/pages/compare-models";

export const meelod: Brand = {
  id: "brand-meelod",
  slug: "meelod",
  name: "Meelod",
  seo: { title: "Meelod e-bike lineup and buyer guide" },
  description:
    "Compare Meelod’s DK300 Plus, Pro, and MAX, including motor and battery specs, warranty terms, and what to verify before riding.",
  website: "https://meelod.com/",
  supportContact: "Support@meelod.com · +1 (626) 362-6684 · Monday–Friday 09:00–18:00 GMT+8",
  suitedFor:
    "Riders comparing Meelod’s DK300 models and checking the specifications and warranty before choosing one.",
  categories: ["other"],
  warrantySummary:
    "The DK300 MAX product FAQ advertises a two-year warranty and a 14-day return window. Meelod’s written policy lists one year for named components, including the frame, motor, and battery, and describes a conditional 30-day return window. Ask Meelod which terms apply to your order.",
  warrantySourceId: "meelod-warranty",
  classSourceIds: ["meelod-dk300-pro", "meelod-dk300", "va-46-2-100", "md-11-117-1", "dc-50-2201-02"],
  classConsiderations:
    "Meelod’s product highlights show 28 mph for the DK300 Plus, Pro, and MAX. The Pro page also mentions 32 mph, and the MAX page embeds a video with 35 mph in the title. Virginia and Maryland Class 3 pedal assistance cuts off at 28 mph. Virginia uses motor input and Maryland uses motor rating for their 750-watt definitions. Ask for the exact model’s pedal-assist cutoff, throttle behavior, and applicable wattage figure before relying on a class label.",
  certificationNotes:
    "The DK300 MAX specification table checked on September 28, 2026 did not name UL 2271, UL 2849, or a certificate number.",
  limitations: [
    "Speed claims on the Pro and MAX pages conflict. Ask Meelod for the pedal-assist and throttle cutoffs for the exact version you are considering.",
    "The manufacturer lists peak motor output. Check the continuous output, motor input, or rated output separately when the distinction matters for your route.",
    "The lineup uses Meelod’s published figures. eBikeQuest has not tested range or confirmed a class for these models.",
  ],
  retailerAvailability:
    "Meelod publishes a model comparison and separate U.S. product pages. Use the manufacturer’s page for current availability and the terms of your order.",
  comparableBrandSlugs: ["dttzh"],
  lineupNotes: "The figures below are from Meelod’s U.S. product pages. Battery capacity is the advertised total for each model.",
  editorialNotes:
    "This guide compares the manufacturer’s published specifications and policies across the DK300 lineup.",
  sections: [
    {
      id: "what-meelod-is",
      heading: "What Meelod sells",
      sourceIds: ["meelod-compare", "meelod-dk300-plus", "meelod-dk300-pro", "meelod-dk300"],
      paragraphs: [
        "Meelod sells moped-style fat-tire bikes direct to riders. Its DK300 Plus, Pro, and MAX share 20-inch fat tires, with the biggest differences in battery capacity and motor configuration.",
        "The Plus lists a 48 V, 20 Ah battery and a 1,200 W peak motor. The Pro keeps the 1,200 W peak rating and has a dual-battery system totaling 48 V, 30 Ah. The MAX lists 2,400 W combined peak from two motors and a 48 V, 40 Ah dual-battery system.",
      ],
    },
    {
      id: "what-the-page-lists",
      heading: "Battery and motor differences",
      sourceIds: ["meelod-dk300-plus", "meelod-dk300-pro", "meelod-dk300"],
      paragraphs: [
        "At the same nominal voltage, the Pro lists 50% more battery capacity than the Plus, and the MAX lists twice the Plus’s capacity. Meelod publishes 1,920 Wh for the MAX. Those differences describe stored energy and do not predict how far each bike will go on the same route.",
        "The Plus specifications distinguish 750 W sustained from 1,200 W peak. The MAX’s 2,400 W figure is combined peak output for two motors. Compare the same kind of power figure on each bike before using wattage to make a decision.",
      ],
    },
    {
      id: "where-to-ride",
      heading: "What to verify before choosing a route",
      sourceIds: ["meelod-dk300-pro", "meelod-dk300", "va-46-2-100", "md-11-117-1", "dc-50-2201-02"],
      paragraphs: [
        "The individual listings show 28 mph in their highlights. The DK300 Pro’s motor description also mentions 32 mph, and a video title on the DK300 MAX page says 35 mph. Ask which mode each figure refers to and whether that mode applies to the version on offer.",
        "Check both the pedal-assist cutoff and the maximum throttle-only speed. Then compare the confirmed figures, the applicable motor specification, and the route’s rules. The class guide and jurisdiction law pages explain which limits to check.",
      ],
    },
    {
      id: "before-you-order",
      heading: "Warranty, returns, and support",
      sourceIds: ["meelod-dk300", "meelod-warranty"],
      paragraphs: [
        "Meelod’s written warranty policy starts coverage at delivery and lists one year for the frame, motor, battery, and other specified components. The DK300 MAX FAQ advertises a two-year warranty. Ask for the coverage on the exact model and order in writing.",
        "The DK300 MAX FAQ describes a 14-day return window and asks customers to report shipping damage within seven days. The separate warranty policy describes a 30-day return request window with conditions. Confirm the applicable window, packaging requirements, and return shipping costs with Meelod.",
      ],
    },
  ],
  lineup: [
    {
      id: "dk300-plus",
      name: "DK300 Plus",
      riderFit: "Riders comparing the lowest listed battery capacity in this lineup",
      distinction: "48 V, 20 Ah battery and a rear hub motor listed at 750 W sustained and 1,200 W peak.",
      sourceId: "meelod-dk300-plus",
    },
    {
      id: "dk300-pro",
      name: "DK300 Pro",
      riderFit: "Riders comparing more battery capacity with the same advertised peak wattage",
      distinction: "48 V, 30 Ah dual-battery system and a 1,200 W peak motor.",
      sourceId: "meelod-dk300-pro",
    },
    {
      id: "dk300-max",
      name: "DK300 MAX",
      riderFit: "Riders researching the dual-motor option",
      distinction: "48 V, 40 Ah dual-battery system and 2,400 W combined peak motor output.",
      sourceId: "meelod-dk300",
    },
  ],
  faq: [
    {
      question: "What changes between the Meelod DK300 Plus, Pro, and MAX?",
      answer:
        "Meelod lists 20 Ah for the Plus, 30 Ah for the Pro, and 40 Ah for the MAX, all at 48 V. The Plus and Pro advertise 1,200 W peak. The MAX lists two motors with 2,400 W combined peak.",
    },
    {
      question: "Is the Meelod DK300 MAX Class 3?",
      answer:
        "The class is unresolved. Meelod advertises a 28 mph top speed and 2,400 W peak, while an embedded video title says 35 mph. Confirm the pedal-assist cutoff, throttle behavior, and applicable motor wattage figure before relying on a class label.",
    },
    {
      question: "Does peak wattage meet the 750-watt rules?",
      answer:
        "Virginia’s statute uses motor input and Maryland uses motor rating. Both use a 750-watt threshold. A peak figure alone does not establish either value.",
    },
  ],
  safetyNotices: [
    {
      id: "meelod-speed-gap",
      severity: "caution",
      commerceRestriction: "caution",
      headline: "Meelod’s Pro and MAX listings show conflicting speed figures.",
      summary:
        "The product highlights show 28 mph. The DK300 Pro description also says up to 32 mph, and an embedded DK300 MAX video title says 35 mph. The pedal-assist cutoff and class for these listings are unresolved.",
      sourceId: "meelod-dk300",
    },
  ],
  safetyReview: {
    checkedAt: recallCheckedAt,
    sourceIds: ["cpsc-meelod"],
    finding: "CPSC recall search checked September 28, 2026; no matching notice returned at that check.",
  },
  retailerLinks: [
    {
      id: "meelod-compare-link",
      retailer: "manufacturer",
      retailerName: "Meelod",
      href: comparisonUrl,
      isAffiliate: false,
      label: "Compare models on Meelod’s site",
      sourceId: "meelod-compare",
    },
  ],
  status: "published",
  researchStatus: "editorially-reviewed",
  publishedAt,
  updatedAt: "2026-12-29T19:28:13.667Z",
  lastVerifiedAt: sourcesCheckedAt,
  officialSources: [
    {
      id: "meelod-compare",
      title: "Meelod model comparison",
      url: comparisonUrl,
      publisher: "Meelod",
      role: "manufacturer",
      accessedAt: sourcesCheckedAt,
    },
    {
      id: "meelod-dk300-plus",
      title: "Meelod DK300 Plus product page",
      url: "https://meelod.com/products/dk300plus",
      publisher: "Meelod",
      role: "manufacturer",
      accessedAt: sourcesCheckedAt,
    },
    {
      id: "meelod-dk300-pro",
      title: "Meelod DK300 Pro product page",
      url: "https://meelod.com/products/dk300pro",
      publisher: "Meelod",
      role: "manufacturer",
      accessedAt: sourcesCheckedAt,
    },
    {
      id: "meelod-dk300",
      title: "Meelod DK300 MAX product page",
      url: "https://meelod.com/products/dk300max",
      publisher: "Meelod",
      role: "manufacturer",
      accessedAt: sourcesCheckedAt,
    },
    {
      id: "meelod-warranty",
      title: "Meelod warranty and after-sales policy",
      url: "https://meelod.com/pages/warranty",
      publisher: "Meelod",
      role: "manufacturer",
      accessedAt: sourcesCheckedAt,
    },
    {
      id: "cpsc-meelod",
      title: "CPSC recall search for Meelod",
      url: "https://www.saferproducts.gov/RestWebServices/Recall?format=json&RecallTitle=Meelod",
      publisher: "U.S. Consumer Product Safety Commission",
      role: "regulator",
      accessedAt: recallCheckedAt,
      note: "Title search returned an empty list on September 28, 2026.",
    },
  ],
};
