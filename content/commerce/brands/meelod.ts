import type { Brand } from "@/types/commerce";

const publishedAt = "2026-09-28";
const recallCheckedAt = "2026-09-28";
const productPageCheckedAt = "2026-12-29";
const dk300MaxUrl = "https://meelod.com/products/dk300max";

export const meelod: Brand = {
  id: "brand-meelod",
  slug: "meelod",
  name: "Meelod",
  seo: { title: "Meelod e-bike buyer guide" },
  description:
    "Meelod's DK300 MAX page lists 2400W peak and a 48V 40Ah pack. It advertises a 28 mph top speed, while a video title on the page says 35 mph. The class is not confirmed.",
  website: "https://meelod.com/",
  supportContact: "Support@meelod.com · +1 (626) 362-6684 · Monday–Friday 09:00–18:00 GMT+8",
  suitedFor:
    "Riders comparing the DK300 MAX who want to check Meelod's power, speed, and warranty claims before buying.",
  categories: ["other"],
  warrantySummary:
    "The DK300 MAX page advertises a two-year warranty, but Meelod's published warranty policy lists one year from delivery for the frame, motor, battery, and other named components. The product page and policy also list different return windows. Ask Meelod which terms apply to your order.",
  warrantySourceId: "meelod-warranty",
  classSourceIds: ["va-46-2-100", "md-11-117-1", "dc-50-2201-02"],
  classConsiderations:
    "Meelod advertises a 28 mph top speed outside the specification table, and a video title on the same page says 35 mph. The table lists 2400W peak for the dual motors but gives no motor input or motor rating. Virginia's definition uses a motor input of no more than 750 watts, and class three pedal assistance ceases at 28 mph. Maryland uses a motor rating of 750 watts or less and the same speed cutoffs. Neither the top-speed claim nor the peak-power figure confirms an e-bike class.",
  certificationNotes:
    "The DK300 MAX specification table checked on September 28, 2026 did not name UL 2271, UL 2849, or a certificate number.",
  limitations: [
    "The page advertises a 28 mph top speed and embeds a video whose title says 35 mph. The specification table does not resolve the discrepancy or specify the pedal-assist cutoff.",
    "The page lists both 48V 40Ah and 1920Wh. Those can describe the same pack, but the page does not show the arithmetic. Both figures are left as published.",
    "A standalone DK300 MAX profile is pending a sourced pedal-assist cutoff, throttle behavior, and motor rating or input.",
  ],
  retailerAvailability:
    "Check Meelod's product page for current DK300 MAX availability.",
  comparableBrandSlugs: ["dttzh"],
  lineupNotes: "The only product page read in full for this guide is the DK300 MAX.",
  editorialNotes:
    "The product page says Meelod was founded in 2022 and mentions a rider community and dealer count. Those are the company's own claims. They are not an independent audit.",
  sections: [
    {
      id: "what-meelod-is",
      heading: "What Meelod is",
      sourceIds: ["meelod-dk300"],
      paragraphs: [
        "Meelod sells the DK300 MAX from meelod.com as a moped-style fat-tire electric bike. The page's questions say the company was founded in 2022 and that support is Support@meelod.com and +1 (626) 362-6684, Monday through Friday, 09:00 to 18:00 GMT+8. The bike is described as shipping in two packages because of its size.",
        "The same questions say the bike arrives partially assembled. The page does not publish a company street address.",
      ],
    },
    {
      id: "what-the-page-lists",
      heading: "What the DK300 MAX page lists",
      sourceIds: ["meelod-dk300"],
      paragraphs: [
        "The specification table lists 2400W peak dual motors, a 1920Wh removable battery, a 4.5A 48V charger, a Shimano 7-speed derailleur, 20×4.0 fat tires, a hydraulic front fork, hydraulic disc brakes, a weight of 59 kg, and a 440 lb combined rider-and-cargo limit. Marketing text above the table also says 48V 40Ah. Size is listed as 187×76×118 cm. Lights are an LED headlight and a taillight with a brake light. The page says GPS tracking is built in.",
        "Meelod advertises a 28 mph top speed above the table, while an embedded video title says 35 mph. The specification table gives no pedal-assist cutoff, throttle behavior, or class. The advertised range is a manufacturer estimate.",
      ],
    },
    {
      id: "where-to-ride",
      heading: "Where can you ride it?",
      sourceIds: ["meelod-dk300", "va-46-2-100", "md-11-117-1", "dc-50-2201-02"],
      paragraphs: [
        "The product page markets the DK300 MAX for city roads and gravel. Virginia and Maryland class three assistance ceases at 28 mph, and both states' wattage definitions are a motor input or a motor rating of 750 watts, not a peak figure. The 28 mph top-speed claim and the 35 mph video title leave the assisted speed unresolved. Check the class guide and the applicable law before planning a ride.",
        "Trail pages in this directory document class-legal access. They are not permission for a bike whose class is unresolved. Start with the class guide and the three law pages.",
      ],
    },
    {
      id: "before-you-order",
      heading: "What to know before ordering",
      sourceIds: ["meelod-dk300", "meelod-warranty"],
      paragraphs: [
        "Ask Meelod when pedal assistance cuts off and whether the throttle works above 20 mph. Also ask for the motor rating or input, because the table gives only peak power.",
        "The product FAQ says to report shipping damage within seven days and describes a 14-day return window. The separate warranty policy describes a 30-day return request window with conditions. Confirm the coverage and return terms for your order with Meelod.",
      ],
    },
  ],
  lineup: [
    {
      id: "dk300-max",
      name: "DK300 MAX",
      riderFit: "Moped-style fat-tire bike on the product page",
      distinction: "2400W peak dual motors and 48V 40Ah / 1920Wh. Meelod advertises a 28 mph top speed without specifying a pedal-assist cutoff.",
      sourceId: "meelod-dk300",
    },
  ],
  faq: [
    {
      question: "Is the Meelod DK300 MAX Class 3?",
      answer:
        "The class is unresolved. Meelod advertises a 28 mph top speed and 2400W peak, while an embedded video title says 35 mph. The page provides no pedal-assist cutoff or motor rating that would confirm Class 3.",
    },
    {
      question: "Does peak wattage meet the 750-watt rules?",
      answer:
        "No. Virginia's statute uses motor input of no more than 750 watts. Maryland uses a motor rating of 750 watts or less. A peak figure is not automatically either number.",
    },
  ],
  safetyNotices: [
    {
      id: "meelod-speed-gap",
      severity: "caution",
      commerceRestriction: "caution",
      headline: "Meelod's page shows conflicting speed figures.",
      summary:
        "Meelod advertises a 28 mph top speed, and an embedded video title says 35 mph. The specification table lists 2400W peak and gives no pedal-assist cutoff. The class is unresolved.",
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
      id: "meelod-dk300-link",
      retailer: "manufacturer",
      retailerName: "Meelod",
      href: dk300MaxUrl,
      isAffiliate: false,
      label: "View the DK300 MAX on Meelod's site",
      sourceId: "meelod-dk300",
    },
  ],
  status: "published",
  researchStatus: "editorially-reviewed",
  publishedAt,
  lastVerifiedAt: productPageCheckedAt,
  officialSources: [
    {
      id: "meelod-dk300",
      title: "Meelod DK300 MAX product page",
      url: dk300MaxUrl,
      publisher: "Meelod",
      role: "manufacturer",
      accessedAt: productPageCheckedAt,
    },
    {
      id: "meelod-warranty",
      title: "Meelod warranty and after-sales policy",
      url: "https://meelod.com/pages/warranty",
      publisher: "Meelod",
      role: "manufacturer",
      accessedAt: productPageCheckedAt,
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
