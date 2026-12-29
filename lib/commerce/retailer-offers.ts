import { unstable_cache } from "next/cache";
import type { RetailerLink } from "@/types/commerce";

const freshnessSeconds = 15 * 60;
const freshnessMs = freshnessSeconds * 1000;
const storefronts = new Set(["www.qlifebike.com", "wiredebikes.com"]);

export const retailerAvailability = {
  InStock: "In stock",
  LimitedAvailability: "Limited availability",
  OutOfStock: "Out of stock",
  BackOrder: "On backorder",
  PreOrder: "Preorder",
} as const;

type Availability = keyof typeof retailerAvailability;
type OfferLink = RetailerLink & { offerVariant: NonNullable<RetailerLink["offerVariant"]> };
type SchemaNode = Record<string, unknown>;

export interface VerifiedRetailerOffer {
  linkId: string;
  retailerName: string;
  href: string;
  sku: string;
  variant: string;
  imageUrl: string;
  price: string;
  currency: "USD";
  availability: Availability;
  checkedAt: number;
  expiresAt: number;
}

function schemaNodes(value: unknown): SchemaNode[] {
  if (Array.isArray(value)) return value.flatMap(schemaNodes);
  if (value === null || typeof value !== "object") return [];

  const node = value as SchemaNode;
  return [node, ...schemaNodes(node["@graph"]), ...schemaNodes(node.hasVariant)];
}

function parseSchema(text: string): SchemaNode[] {
  try {
    return schemaNodes(JSON.parse(text));
  } catch {
    return [];
  }
}

function httpsUrl(value: unknown, base: URL): URL | null {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value, base);
    return url.protocol === "https:" && !url.username && !url.password ? url : null;
  } catch {
    return null;
  }
}

export function readStorefrontOffer(
  html: string,
  link: OfferLink,
): Pick<VerifiedRetailerOffer, "price" | "currency" | "availability" | "imageUrl"> | null {
  const href = new URL(link.href);
  const products = Array.from(
    html.matchAll(/<script\b[^>]*\stype\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script\s*>/gi),
    ([, json]) => parseSchema(json),
  ).flat();

  const matches = products
    .filter((node) => node["@type"] === "Product" && node.sku === link.offerVariant.sku)
    .flatMap((product) =>
      schemaNodes(product.offers)
        .filter((offer) => offer["@type"] === "Offer" && httpsUrl(offer.url, href)?.href === href.href)
        .map((offer) => ({ offer, image: product.image })),
    );

  const quotes = matches.map(({ offer, image }) => {
    const picture = Array.isArray(image) ? image[0] : image;
    const imageUrl = httpsUrl(typeof picture === "object" && picture !== null
      ? (picture as SchemaNode).url : picture, href);
    const amount = String(offer.price);
    const availability = typeof offer.availability === "string"
      ? offer.availability.match(/^https?:\/\/schema\.org\/(\w+)$/)?.[1] : undefined;

    if (
      offer.priceCurrency !== "USD" ||
      !/^\d{1,7}(\.\d{1,2})?$/.test(amount) ||
      Number(amount) <= 0 ||
      !availability || !Object.hasOwn(retailerAvailability, availability) ||
      !imageUrl || (imageUrl.hostname !== href.hostname && imageUrl.hostname !== "cdn.shopify.com")
    ) {
      return null;
    }

    return {
      price: Number(amount).toFixed(2),
      currency: "USD" as const,
      availability: availability as Availability,
      imageUrl: imageUrl.href,
    };
  });

  const first = quotes[0];
  if (!first || quotes.some((quote) =>
    !quote || quote.price !== first.price || quote.availability !== first.availability
  )) {
    return null;
  }
  return first;
}

const checkRetailerOffer = unstable_cache(async (
  link: OfferLink,
  windowEndsAt: number,
): Promise<VerifiedRetailerOffer | null> => {
  try {
    const response = await fetch(link.href, {
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(4500),
      headers: {
        Accept: "text/html",
        "Accept-Language": "en-US,en;q=0.9",
        "Cache-Control": "no-cache",
        "User-Agent": "eBikeQuest/1.0 (+https://www.ebikequest.com)",
      },
    });
    if (!response.ok) return null;

    const quote = readStorefrontOffer(await response.text(), link);
    const ageSeconds = Number(response.headers.get("age") ?? "0");
    if (!quote || !Number.isFinite(ageSeconds) || ageSeconds < 0) return null;

    const checkedAt = Date.now() - ageSeconds * 1000;
    return {
      ...quote,
      linkId: link.id,
      retailerName: link.retailerName,
      href: link.href,
      sku: link.offerVariant.sku,
      variant: link.offerVariant.label,
      checkedAt,
      expiresAt: Math.min(windowEndsAt, checkedAt + freshnessMs),
    };
  } catch {
    return null;
  }
}, ["verified-retailer-offer-v1"], { revalidate: freshnessSeconds });

export async function getVerifiedRetailerOffer(
  links: RetailerLink[],
): Promise<VerifiedRetailerOffer | null> {
  const link = links.find((entry): entry is OfferLink =>
    entry.retailer === "manufacturer" && !entry.isAffiliate && Boolean(entry.offerVariant),
  );
  if (!link) return null;

  if (!URL.canParse(link.href)) return null;
  const href = new URL(link.href);
  if (href.protocol !== "https:" || href.username || href.password || !storefronts.has(href.host)) {
    return null;
  }

  // A new cache key at the boundary requires a fresh check before we can show a quote.
  const windowEndsAt = (Math.floor(Date.now() / freshnessMs) + 1) * freshnessMs;
  const offer = await checkRetailerOffer(link, windowEndsAt);
  return offer && Date.now() < offer.expiresAt ? offer : null;
}
