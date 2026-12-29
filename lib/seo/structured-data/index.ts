import { EDITORIAL_TEAM } from "@/config/authors";
import { siteConfig } from "@/config/site";
import type { VerifiedRetailerOffer } from "@/lib/commerce/retailer-offers";
import type { Author, FAQItem, Reviewer } from "@/types/content";

const CANONICAL_SITE_URL = "https://www.ebikequest.com";
const ORGANIZATION_ID = `${CANONICAL_SITE_URL}/#organization`;
const WEBSITE_ID = `${CANONICAL_SITE_URL}/#website`;
const DEFAULT_IMAGE_PATH = "/images/hero.jpg";
const PUBLISHER_LOGO_URL = `${CANONICAL_SITE_URL}/apple-touch-icon.png`;

function absoluteUrl(path: string): string {
  const base = siteConfig.url.replace(/\/$/, "");
  if (!path.startsWith("/")) return `${base}/${path}`;
  return `${base}${path}`;
}

function absoluteImageUrl(imagePath: string): string {
  if (imagePath.startsWith("http")) return imagePath;
  return absoluteUrl(imagePath);
}

function toIsoDateTime(date: string): string {
  return date.includes("T") ? date : `${date}T00:00:00.000Z`;
}

function buildImageObject(imagePath: string, caption?: string) {
  return {
    "@type": "ImageObject",
    url: absoluteImageUrl(imagePath),
    ...(caption ? { caption } : {}),
  };
}

function buildWebPageRef(path: string, name?: string) {
  return {
    "@type": "WebPage",
    "@id": absoluteUrl(path),
    ...(name ? { name } : {}),
  };
}

export function buildOrganizationEntity() {
  return {
    "@type": "Organization" as const,
    "@id": ORGANIZATION_ID,
    name: siteConfig.name,
    url: CANONICAL_SITE_URL,
  };
}

function buildPublisherEntity() {
  return {
    ...buildOrganizationEntity(),
    logo: {
      "@type": "ImageObject",
      url: PUBLISHER_LOGO_URL,
    },
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    ...buildPublisherEntity(),
    description: siteConfig.description,
    email: siteConfig.helpEmail,
    sameAs: [siteConfig.youtubeChannelUrl],
    parentOrganization: {
      "@type": "Organization",
      ...siteConfig.operator,
    },
    publishingPrinciples: `${CANONICAL_SITE_URL}/editorial-standards`,
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: siteConfig.name,
    url: CANONICAL_SITE_URL,
    description: siteConfig.description,
    publisher: buildOrganizationEntity(),
  };
}

export function buildVideoSchema(video: {
  title: string;
  description: string;
  watchUrl: string;
  embedUrl: string;
  thumbnailUrl: string;
  uploadDate: string;
  duration: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.title,
    description: video.description,
    url: video.watchUrl,
    embedUrl: video.embedUrl,
    thumbnailUrl: [video.thumbnailUrl],
    uploadDate: video.uploadDate,
    duration: video.duration,
    creator: buildOrganizationEntity(),
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: buildWebPageRef(item.path, item.name),
    })),
  };
}

export function buildFaqSchema(faq: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

function buildEditorialCredit(credit: Author | Reviewer) {
  if (credit.id === EDITORIAL_TEAM.id) {
    const url = absoluteUrl(EDITORIAL_TEAM.url);
    return {
      "@type": "Organization",
      "@id": url,
      name: EDITORIAL_TEAM.name,
      url,
    };
  }

  return {
    "@type": "Person",
    name: credit.name,
    ...("credentials" in credit && credit.credentials
      ? { jobTitle: credit.credentials }
      : {}),
    ...("title" in credit && credit.title ? { jobTitle: credit.title } : {}),
    ...("url" in credit && credit.url ? { url: new URL(credit.url, siteConfig.url).href } : {}),
  };
}

export function buildArticleSchema(options: {
  title: string;
  description: string;
  path: string;
  publishedAt: string;
  updatedAt: string;
  author: Author;
  reviewedBy: Reviewer;
  imagePath?: string;
  about?: { name: string; url?: string };
}) {
  const imagePath = options.imagePath ?? DEFAULT_IMAGE_PATH;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: options.title,
    description: options.description,
    url: absoluteUrl(options.path),
    datePublished: toIsoDateTime(options.publishedAt),
    dateModified: toIsoDateTime(options.updatedAt),
    author: buildEditorialCredit(options.author),
    publisher: buildPublisherEntity(),
    image: buildImageObject(imagePath, options.title),
    mainEntityOfPage: {
      ...buildWebPageRef(options.path),
      reviewedBy: buildEditorialCredit(options.reviewedBy),
    },
    ...(options.about
      ? {
          about: {
            "@type": "Brand",
            name: options.about.name,
            ...(options.about.url ? { url: options.about.url } : {}),
          },
        }
      : {}),
  };
}

export function buildTrailPlaceSchema(options: {
  title: string;
  description: string;
  path: string;
  locationName?: string;
  lat?: number;
  lng?: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Place",
    name: options.title,
    description: options.description,
    url: absoluteUrl(options.path),
    ...(options.locationName
      ? {
          address: {
            "@type": "PostalAddress",
            addressLocality: options.locationName,
            addressCountry: "US",
          },
        }
      : {}),
    ...(options.lat != null && options.lng != null
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: options.lat,
            longitude: options.lng,
          },
        }
      : {}),
  };
}

/** @deprecated Use buildTrailPlaceSchema */
export const buildTrailSchema = buildTrailPlaceSchema;

export function buildLawDatasetSchema(options: {
  title: string;
  description: string;
  path: string;
  lastUpdated: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: options.title,
    description: options.description,
    url: absoluteUrl(options.path),
    dateModified: toIsoDateTime(options.lastUpdated),
    creator: buildOrganizationEntity(),
  };
}

export function buildItemListSchema(
  items: { name: string; path?: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.path ? { url: absoluteUrl(item.path) } : {}),
    })),
  };
}

export function buildWebPageSchema(options: {
  title: string;
  description: string;
  path: string;
  dateModified?: string;
}) {
  return {
    "@context": "https://schema.org",
    ...buildWebPageRef(options.path),
    name: options.title,
    description: options.description,
    url: absoluteUrl(options.path),
    ...(options.dateModified ? { dateModified: toIsoDateTime(options.dateModified) } : {}),
    isPartOf: {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: siteConfig.name,
      url: CANONICAL_SITE_URL,
    },
    publisher: buildPublisherEntity(),
  };
}

export function buildAboutPageSchema(options: {
  title: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: options.title,
    description: options.description,
    url: absoluteUrl(options.path),
    publisher: buildPublisherEntity(),
  };
}

export function buildProductOfferSchema(options: {
  name: string;
  description: string;
  path: string;
  brandName: string;
  offer: VerifiedRetailerOffer;
}) {
  const { offer } = options;
  const pageUrl = absoluteUrl(options.path);

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${pageUrl}#product`,
    name: `${options.name} (${offer.variant})`,
    description: options.description,
    url: pageUrl,
    sku: offer.sku,
    image: offer.imageUrl,
    brand: { "@type": "Brand", name: options.brandName },
    offers: {
      "@type": "Offer",
      url: offer.href,
      price: offer.price,
      priceCurrency: offer.currency,
      availability: `https://schema.org/${offer.availability}`,
      seller: {
        "@type": "Organization",
        name: offer.retailerName,
        url: new URL(offer.href).origin,
      },
    },
  };
}

export function toJsonLdDocument(
  data: Record<string, unknown> | Record<string, unknown>[],
): Record<string, unknown> {
  if (!Array.isArray(data)) {
    return data;
  }

  return {
    "@context": "https://schema.org",
    "@graph": data.map((entry) => {
      const { "@context": _context, ...rest } = entry;
      return rest;
    }),
  };
}
