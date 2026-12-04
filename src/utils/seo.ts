import type { Metadata } from "next";

export const SITE_URL = "https://www.zircondentalandimplantstudio.com";

export const CLINIC_NAME = "Zircon Dental & Implant Studio";

export const CLINIC_SHORT_NAME = "Zircon Dental";

export const LOCATION = {
  city: "Pune",
  locality: "Wakad",
  district: "Pimpri-Chinchwad",
  state: "Maharashtra",
  postalCode: "411057",
  country: "India",
  countryCode: "IN",
  address:
    "Shop No. 72, Western Avenue, Opp. Phoenix Mall Road, Wakad, Pune 411057, India",
  // Matches SITE_CONFIG.coordinates in utils/constants.ts
  latitude: 18.602580182434046,
  longitude: 73.75416581077242,
  mapUrl: "https://maps.app.goo.gl/GDjxUeF31CDmJMYF9",
};

export const LOGO_PATH = "/images/Logo.png";
export const LOGO_URL = `${SITE_URL}${LOGO_PATH}`;
export const DEFAULT_OG_IMAGE = LOGO_PATH;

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

// Single source of truth for doctor schema.
// Keep in sync with src/data/doctors.ts (display copy).
export const DOCTORS = [
  {
    id: "dr-akansha-lakde",
    name: "Dr. Aakanksha Lakde-Anarase",
    jobTitle: "Dental Surgeon & Cosmetic Dentist",
    description:
      "Oral and maxillofacial surgeon specializing in dental implants and full mouth rehabilitation at Zircon Dental & Implant Studio, Wakad, Pune.",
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
      "Dental surgeon specializing in full mouth rehabilitation, dental implants, and single-visit root canal treatment at Zircon Dental & Implant Studio, Wakad, Pune.",
    credentials: ["Bachelor of Dental Surgery (BDS)"],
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
 * Ignores USD values on purpose.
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

    alternates: {
      canonical: canonicalUrl,
    },

    openGraph: {
      type,
      locale: "en_IN",
      url: canonicalUrl,
      siteName: CLINIC_NAME,
      title,
      description,
      images: [
        {
          url: imageUrl,
          alt: `${title} | ${CLINIC_NAME}`,
        },
      ],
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

/**
 * Main clinic entity. Render once, site-wide, in the root layout.
 */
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
    telephone: "+917558697707",
    email: "Zircondental77@gmail.com",
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, Credit Card, Debit Card, UPI, Bank Transfer",

    address: {
      "@type": "PostalAddress",
      streetAddress: "Shop No. 72, Western Avenue, Opp. Phoenix Mall Road",
      addressLocality: "Wakad",
      addressRegion: "Maharashtra",
      postalCode: "411057",
      addressCountry: "IN",
    },

    geo: {
      "@type": "GeoCoordinates",
      latitude: LOCATION.latitude,
      longitude: LOCATION.longitude,
    },

    hasMap: LOCATION.mapUrl,

    areaServed: [
      { "@type": "City", name: "Pune" },
      { "@type": "City", name: "Pimpri-Chinchwad" },
      { "@type": "Place", name: "Wakad" },
      { "@type": "Place", name: "Hinjewadi" },
      { "@type": "Place", name: "Baner" },
      { "@type": "Place", name: "Balewadi" },
      { "@type": "Place", name: "Tathawade" },
      { "@type": "Place", name: "Pimple Saudagar" },
      { "@type": "Place", name: "Pimple Nilakh" },
      { "@type": "Place", name: "Kothrud" },
      { "@type": "Place", name: "Aundh" },
      { "@type": "Place", name: "Kharadi" },
      { "@type": "Place", name: "Hadapsar" },
      { "@type": "Place", name: "Kalyani Nagar" },
      { "@type": "Place", name: "Viman Nagar" },
      { "@type": "Place", name: "Koregaon Park" },
    ],

    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "10:00",
        closes: "22:00",
      },
    ],

    medicalSpecialty: [
      "Dentistry",
      "Implantology",
      "Orthodontics",
      "Oral Surgery",
      "Cosmetic Dentistry",
      "Pediatric Dentistry",
    ],

    employee: DOCTORS.map((doc) => ({ "@id": `${SITE_URL}/#${doc.id}` })),

    parentOrganization: { "@id": `${SITE_URL}/#organization` },

    sameAs: [
      "https://www.instagram.com/zircondental_pune",
      "https://www.facebook.com/Zircondentalandimplantstudio",
    ],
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
    sameAs: [
      "https://www.instagram.com/zircondental_pune",
      "https://www.facebook.com/Zircondentalandimplantstudio",
    ],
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
    medicalSpecialty: "Dentistry",
    worksFor: { "@id": `${SITE_URL}/#dentist` },
    url: getCanonicalUrl("about"),
    hasCredential: [...doc.credentials],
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

/**
 */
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
    procedureType: "https://schema.org/TherapeuticProcedure",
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

/** Only use with real, verifiable reviews that appear on the page. */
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
