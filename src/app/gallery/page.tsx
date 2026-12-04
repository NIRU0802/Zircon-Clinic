import type { Metadata } from "next";
import {
  SITE_URL,
  generatePageSEO,
  generateWebPageSchema,
  generateBreadcrumbSchema,
} from "@/utils/seo";
import JsonLd from "@/components/seo/JsonLd";
import GalleryPageClient from "@/components/views/GalleryPageClient";

const TITLE = "Clinic Gallery | Zircon Dental & Implant Studio, Wakad";
const DESCRIPTION =
  "Take a virtual tour of Zircon Dental & Implant Studio in Wakad, Pune: our clinic, equipment and treatment rooms.";

export const metadata: Metadata = generatePageSEO({
  title: TITLE,
  description: DESCRIPTION,
  slug: "gallery",
  keywords: ["zircon dental gallery", "dental clinic wakad photos", "dental clinic pune"],
});

export default function Page() {
  return (
    <>
      <JsonLd data={generateWebPageSchema(TITLE, DESCRIPTION, "gallery")} />
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: "Home", url: SITE_URL },
          { name: "Gallery", url: `/gallery` },
        ])}
      />
      <GalleryPageClient />
    </>
  );
}