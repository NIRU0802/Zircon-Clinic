import type { Metadata } from "next";
import {
  SITE_URL,
  generatePageSEO,
  generateWebPageSchema,
  generateBreadcrumbSchema,
} from "@/utils/seo";
import JsonLd from "@/components/seo/JsonLd";
import AboutPageClient from "@/components/views/AboutPageClient";

const TITLE = "About Zircon Dental | Implant Dentists in Wakad, Pune";
const DESCRIPTION =
  "Meet Dr. Manoj Kumar Anarase and Dr. Aakanksha Lakde-Anarase, the implant and cosmetic dentists at Zircon Dental & Implant Studio, Wakad, Pune.";

export const metadata: Metadata = generatePageSEO({
  title: TITLE,
  description: DESCRIPTION,
  slug: "about",
  keywords: ["about zircon dental", "dentists in wakad", "implant dentist pune", "dr aakanksha lakde-anarase", "dr manoj kumar anarase"],
});

export default function Page() {
  return (
    <>
      <JsonLd data={generateWebPageSchema(TITLE, DESCRIPTION, "about")} />
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: "Home", url: SITE_URL },
          { name: "About", url: `/about` },
        ])}
      />
      <AboutPageClient />
    </>
  );
}