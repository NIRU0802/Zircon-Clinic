import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  treatments,
  getTreatmentBySlug,
  getRelatedTreatments,
} from "@/data/treatments";
import {
  SITE_URL,
  generateTreatmentSEO,
  generateMedicalProcedureSchema,
  generateFAQSchema,
  generateBreadcrumbSchema,
  getStartingPriceDisplay,
} from "@/utils/seo";
import JsonLd from "@/components/seo/JsonLd";
import TreatmentDetailClient from "@/components/treatment/TreatmentDetailClient";

export function generateStaticParams() {
  return treatments.map((treatment) => ({
    slug: treatment.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);

  if (!treatment) {
    return {
      title: { absolute: "Treatment Not Found | Zircon Dental & Implant Studio" },
      robots: { index: false, follow: false },
    };
  }

  return generateTreatmentSEO(
    treatment.title,
    treatment.description,
    treatment.slug,
    getStartingPriceDisplay(treatment.priceRange),
    treatment.metaTitle,
    treatment.metaDescription
  );
}

export default async function TreatmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);

  if (!treatment) {
    notFound();
  }

  const relatedTreatments = getRelatedTreatments(slug, 4);

  const procedureSchema = generateMedicalProcedureSchema(
    treatment.title,
    treatment.description,
    treatment.slug
  );

  const faqSchema = generateFAQSchema(treatment.faqs ?? []);

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Treatments", url: `${SITE_URL}/treatments` },
    { name: treatment.title, url: `${SITE_URL}/treatments/${treatment.slug}` },
  ]);

  return (
    <>
      <JsonLd data={procedureSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />
      <TreatmentDetailClient
        treatment={treatment}
        relatedTreatments={relatedTreatments}
      />
    </>
  );
}
