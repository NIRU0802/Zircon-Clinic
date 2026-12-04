import type { Metadata } from "next";
import {
  SITE_URL,
  generatePageSEO,
  generateWebPageSchema,
  generateBreadcrumbSchema,
} from "@/utils/seo";
import JsonLd from "@/components/seo/JsonLd";
import BlogPageClient from "@/components/views/BlogPageClient";

const TITLE = "Dental Blog | Tips and Guides from Zircon Dental, Pune";
const DESCRIPTION =
  "Dental implant guides, root canal advice, smile design and oral health tips from the dentists at Zircon Dental & Implant Studio, Wakad, Pune.";

export const metadata: Metadata = generatePageSEO({
  title: TITLE,
  description: DESCRIPTION,
  slug: "blog",
  keywords: ["dental blog pune", "dental implant guide", "oral health tips", "dentist blog wakad"],
});

export default function Page() {
  return (
    <>
      <JsonLd data={generateWebPageSchema(TITLE, DESCRIPTION, "blog")} />
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: "Home", url: SITE_URL },
          { name: "Blog", url: `/blog` },
        ])}
      />
      <BlogPageClient />
    </>
  );
}