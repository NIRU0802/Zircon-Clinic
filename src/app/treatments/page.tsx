import type { Metadata } from "next";
import {
  SITE_URL,
  generatePageSEO,
  generateWebPageSchema,
  generateBreadcrumbSchema,
} from "@/utils/seo";
import JsonLd from "@/components/seo/JsonLd";
import TreatmentsPageClient from "@/components/views/TreatmentsPageClient";

const TITLE = "Dental Treatments in Wakad, Pune | Zircon Dental";
const DESCRIPTION =
  "Dental implants, root canal, braces and aligners, smile design, crowns, teeth whitening, oral surgery and child dentistry at Zircon Dental, Wakad, Pune.";

export const metadata: Metadata = generatePageSEO({
  title: TITLE,
  description: DESCRIPTION,
  slug: "treatments",
  keywords: ["dental treatments pune", "dental treatments wakad", "dental implants wakad", "root canal wakad", "orthodontics wakad"],
});

export default function Page() {
  return (
    <>
      <JsonLd data={generateWebPageSchema(TITLE, DESCRIPTION, "treatments")} />
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: "Home", url: SITE_URL },
          { name: "Treatments", url: `/treatments` },
        ])}
      />
      <TreatmentsPageClient />
    </>
  );
}