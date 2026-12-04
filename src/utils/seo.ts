import type { Metadata } from "next";
import { SITE_CONFIG } from "@/utils/constants";

export const SITE_URL = "https://www.zircondentalandimplantstudio.com";

export const CLINIC_NAME = SITE_CONFIG.name;
export const CLINIC_SHORT_NAME = SITE_CONFIG.shortName;

const PHONE_E164 = SITE_CONFIG.phone.replace(/\s/g, "");
const GBP_URL = `https://www.google.com/maps?cid=${SITE_CONFIG.googleCid}`;

export const LOCATION = {
  city: "Pune",
  locality: "Wakad",
  district: "Pimpri-Chinchwad",
  state: SITE_CONFIG.state,
  postalCode: SITE_CONFIG.pincode,
  country: "India",
  countryCode: "IN",
  address: SITE_CONFIG.address,
  streetAddress: SITE_CONFIG.streetAddress,
  latitude: SITE_CONFIG.coordinates.latitude,
  longitude: SITE_CONFIG.coordinates.longitude,
  mapUrl: SITE_CONFIG.googleMapsUrl,
};

export const LOGO_PATH = "/images/Logo.png";
export const LOGO_URL = `${SITE_URL}${LOGO_PATH}`;
export const DEFAULT_OG_IMAGE = LOGO_PATH;

export const SAME_AS = [
  SITE_CONFIG.social.instagram,
  SITE_CONFIG.social.facebook,
  GBP_URL,
];

export const DEFAULT_DESCRIPTION =
  "Zircon Dental & Implant Studio is a modern dental clinic in Wakad, Pune, offering dental implants, root canal treatment, braces, aligners, crowns, veneers, teeth whitening and comprehensive dental care.";

export const DEFAULT_KEYWORDS = [
  "dentist in pune",
  "dental clinic in pune",
  "dentist in wakad",
  "dental clinic in wakad",
  "dentist wakad pune",
  "dental clinic wakad pune",
  "dentist in pimpri chinchwad",
  "dental clinic in pimpri chinchwad",
  "dentist near phoenix mall pune",
  "dental clinic near phoenix mall pune",
  "zircon dental",
  "zircon dental pune",
];

// Areas patients realistically travel from.
const AREAS_SERVED = [
  "Wakad",
  "Hinjewadi",
  "Baner",
  "Balewadi",
  "Tathawade",
  "Pimple Saudagar",
  "Pimple Nilakh",
  "Aundh",
  "Pimpri-Chinchwad",
  "Pune",
];

// Single source of truth for doctor schema.
// Keep in sync with src/data/doctors.ts (display copy).
export const DOCTORS = [
  {
    id: "dr-akansha-lakde",
    name: "Dr. Aakanksha Lakde-Anarase",
    jobTitle: "Dental Surgeon & Cosmetic Dentist",
    description:
      "Dental Surgeon and Cosmetic Dentist (MDS in Oral & Maxillofacial Surgery) with 5+ years of experience in dental implants, smile design and full mouth rehabilitation at Zircon Dental & Implant Studio, Wakad, Pune.",
    credentials: [
      "MDS - Oral & Maxillofacial Surgery",
      "Fellow - International Congress of Oral Implantologists (ICOI)",
    ],
  },
  {
    id: "dr-manoj-anarase",
    name: "Dr. Manoj Kumar Anarase",
    jobTitle: "Chief Dental Surgeon & Head Dentist",
    description:
      "Chief Dental Surgeon and Head Dentist with 10+ years of experience in full mouth rehabilitation, dental implants and single-visit root canal treatment at Zircon Dental & Implant Studio, Wakad, Pune.",
    credentials: [
      "Bachelor of Dental Surgery (BDS)",
      "Advanced Training in Full Mouth Rehabilitation",
    ],
  },
] as const;

export interface PageSEOProps {
  title: string;
  description: string;
  keywords?: string[];
  slug?: string;
  image?: string;
  type?: "website" | "article";
  noIndex?: boolean;
}

function normalizeSlug(slug = ""): string {
  return slug.replace(/^\/+|\/+$/g, "");
}

export function getCanonicalUrl(slug = ""): string {
  const normalizedSlug = normalizeSlug(slug);
  return normalizedSlug ? `${SITE_URL}/${normalizedSlug}` : SITE_URL;
}

export function getAbsoluteImageUrl(image = DEFAULT_OG_IMAGE): string {
  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }
  return `${SITE_URL}${image.startsWith("/") ? image : `/${image}`}`;
}

/**
 * Pulls the first ₹ amount out of strings like "₹25,000 - ₹50,000 per implant".
 * Returns display form ("₹25,000") or "" if none found.
 */
export function getStartingPriceDisplay(text?: string): string {
  if (!text) return "";
  const match = text.match(/₹\s?[\d,]+/);
  return match ? match[0].replace(/\s/g, "") : "";
}

export function generatePageSEO({
  title,
  description,
  keywords = [],
  slug = "",
  image = DEFAULT_OG_IMAGE,
  type = "website",
  noIndex = false,
}: PageSEOProps): Metadata {
  const canonicalUrl = getCanonicalUrl(slug);
  const imageUrl = getAbsoluteImageUrl(image);

  const mergedKeywords = Array.from(
    new Set([...keywords, ...DEFAULT_KEYWORDS])
  );

  return {
    // absolute: use the title exactly as given, so the root layout's
    // "%s | Zircon Dental Wakad, Pune" template is not appended twice.
    title: { absolute: title },
    description,
    keywords: mergedKeywords,

    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },

    alternates: { canonical: canonicalUrl },

    openGraph: {
      type,
      locale: "en_IN",
      url: canonicalUrl,
      siteName: CLINIC_NAME,
      title,
      description,
      images: [{ url: imageUrl, alt: `${title} | ${CLINIC_NAME}` }],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export function generateTreatmentSEO(
  treatmentName: string,
  description: string,
  slug: string,
  price?: string,
  metaTitle?: string,
  metaDescription?: string
): Metadata {
  const name = treatmentName.trim();
  const lower = name.toLowerCase();

  const treatmentSlug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const locationKeywords = [
    `${lower} pune`,
    `${lower} wakad`,
    `${lower} pimpri chinchwad`,
    `${lower} maharashtra`,
    `${lower} cost pune`,
    `best ${lower} pune`,
    `best ${lower} wakad`,
  ];

  const priceText = price ? ` Starting from ${price}.` : "";

  const title = metaTitle?.trim() || `${name} in Pune | ${CLINIC_SHORT_NAME}`;

  const finalDescription =
    metaDescription?.trim() ||
    `${description}${priceText} Get expert ${lower} treatment at ${CLINIC_NAME}, Wakad, Pune. Book a dental consultation today.`;

  return generatePageSEO({
    title,
    description: finalDescription,
    keywords: locationKeywords,
    slug: `treatments/${slug || treatmentSlug}`,
  });
}

/** Main clinic entity. Render once, site-wide, in the root layout. */
export function generateDentistSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": `${SITE_URL}/#dentist`,
    name: CLINIC_NAME,
    alternateName: CLINIC_SHORT_NAME,
    url: SITE_URL,
    logo: LOGO_URL,
    image: LOGO_URL,
    description: DEFAULT_DESCRIPTION,
    telephone: PHONE_E164,
    email: SITE_CONFIG.email,
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, Credit Card, Debit Card, UPI, Bank Transfer",

    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.streetAddress,
      addressLocality: "Wakad",
      addressRegion: SITE_CONFIG.state,
      postalCode: SITE_CONFIG.pincode,
      addressCountry: "IN",
    },

    geo: {
      "@type": "GeoCoordinates",
      latitude: LOCATION.latitude,
      longitude: LOCATION.longitude,
    },

    hasMap: LOCATION.mapUrl,

    areaServed: AREAS_SERVED.map((name) => ({
      "@type": name === "Pune" || name === "Pimpri-Chinchwad" ? "City" : "Place",
      name,
    })),

    openingHoursSpecification: SITE_CONFIG.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [...h.days],
      opens: h.opens,
      closes: h.closes,
    })),

    medicalSpecialty: "https://schema.org/Dentistry",

    employee: DOCTORS.map((doc) => ({ "@id": `${SITE_URL}/#${doc.id}` })),

    parentOrganization: { "@id": `${SITE_URL}/#organization` },

    sameAs: SAME_AS,
  };
}

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: CLINIC_NAME,
    url: SITE_URL,
    logo: LOGO_URL,
    description: DEFAULT_DESCRIPTION,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: PHONE_E164,
      contactType: "customer service",
      areaServed: "IN",
    },
    sameAs: SAME_AS,
  };
}

export function generateWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: CLINIC_NAME,
    url: SITE_URL,
    description: DEFAULT_DESCRIPTION,
    publisher: { "@id": `${SITE_URL}/#organization` },
    about: { "@id": `${SITE_URL}/#dentist` },
    inLanguage: "en-IN",
  };
}

export function generateDoctorSchemas() {
  return DOCTORS.map((doc) => ({
    "@context": "https://schema.org",
    "@type": "Physician",
    "@id": `${SITE_URL}/#${doc.id}`,
    name: doc.name,
    jobTitle: doc.jobTitle,
    description: doc.description,
    medicalSpecialty: "https://schema.org/Dentistry",
    worksFor: { "@id": `${SITE_URL}/#dentist` },
    url: getCanonicalUrl("about"),
    hasCredential: doc.credentials.map((credential) => ({
      "@type": "EducationalOccupationalCredential",
      name: credential,
    })),
  }));
}

export function generateWebPageSchema(
  title: string,
  description: string,
  slug = ""
) {
  const url = getCanonicalUrl(slug);

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#dentist` },
    inLanguage: "en-IN",
  };
}

export function generateBreadcrumbSchema(
  items: Array<{ name: string; url: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : getCanonicalUrl(item.url),
    })),
  };
}

export function generateMedicalProcedureSchema(
  name: string,
  description: string,
  slug?: string
) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name,
    description,
    relevantSpecialty: {
      "@type": "MedicalSpecialty",
      name: "Dentistry",
    },
    provider: { "@id": `${SITE_URL}/#dentist` },
  };

  if (slug) {
    schema["@id"] = `${getCanonicalUrl(`treatments/${slug}`)}#procedure`;
    schema.url = getCanonicalUrl(`treatments/${slug}`);
  }

  return schema;
}

/** Only use with FAQs that are visible on the same page. */
export function generateFAQSchema(
  faqs: Array<{ question: string; answer: string }>
) {
  if (!faqs.length) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/**
 * Only use with real, verifiable reviews that appear on the page.
 * Currently unused. Keep it that way unless the reviews are genuine.
 */
export function generateReviewSchema(
  reviews: Array<{
    name: string;
    rating: number;
    review: string;
    date: string;
  }>
) {
  if (!reviews.length) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": `${SITE_URL}/#dentist`,
    name: CLINIC_NAME,
    review: reviews.map((review) => ({
      "@type": "Review",
      author: { "@type": "Person", name: review.name },
      reviewRating: {
        "@type": "Rating",
        ratingValue: review.rating,
        bestRating: 5,
        worstRating: 1,
      },
      reviewBody: review.review,
      datePublished: review.date,
    })),
  };
}