import type { Metadata } from "next";
import {
  SITE_URL,
  generatePageSEO,
  generateWebPageSchema,
  generateBreadcrumbSchema,
  generateFAQSchema,
} from "@/utils/seo";
import JsonLd from "@/components/seo/JsonLd";
import { pricingFaqs } from "@/data/pricingFaqs";
import PricingPageClient from "@/components/views/PricingPageClient";

const TITLE = "Dental Treatment Cost in Pune | Zircon Dental Wakad";
const DESCRIPTION =
  "Dental implant, root canal, braces, crown and cosmetic dentistry price ranges in Pune. EMI options and consultation at Zircon Dental, Wakad.";

export const metadata: Metadata = generatePageSEO({
  title: TITLE,
  description: DESCRIPTION,
  slug: "pricing",
  keywords: [
    "dental implant cost pune",
    "root canal cost pune",
    "braces cost pune",
    "dental treatment cost wakad",
    "dentist fees pune",
  ],
});

export default function Page() {
  return (
    <>
      <JsonLd data={generateWebPageSchema(TITLE, DESCRIPTION, "pricing")} />
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: "Home", url: SITE_URL },
          { name: "Pricing", url: `${SITE_URL}/pricing` },
        ])}
      />
      <JsonLd data={generateFAQSchema(pricingFaqs)} />
      <PricingPageClient />
    </>
  );
}