import type { Metadata } from "next";
import {
  SITE_URL,
  generatePageSEO,
  generateWebPageSchema,
  generateBreadcrumbSchema,
} from "@/utils/seo";
import JsonLd from "@/components/seo/JsonLd";
import ContactPageClient from "@/components/views/ContactPageClient";

const TITLE = "Book a Dental Appointment | Zircon Dental, Wakad Pune";
const DESCRIPTION =
  "Book a consultation at Zircon Dental & Implant Studio, opposite Phoenix Mall Road, Wakad, Pune. Call +91 75586 97707 or message us on WhatsApp.";

export const metadata: Metadata = generatePageSEO({
  title: TITLE,
  description: DESCRIPTION,
  slug: "contact",
  keywords: ["book dental appointment pune", "dentist appointment wakad", "dental clinic contact wakad", "zircon dental address"],
});

export default function Page() {
  return (
    <>
      <JsonLd data={generateWebPageSchema(TITLE, DESCRIPTION, "contact")} />
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: "Home", url: SITE_URL },
          { name: "Contact", url: `/contact` },
        ])}
      />
      <ContactPageClient />
    </>
  );
}