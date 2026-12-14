
import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import TreatmentsSection from "@/components/home/TreatmentsSection";
import PricingSection from "@/components/home/PricingSection";


// import VideoSection from "@/components/home/VideoSection";
import DoctorsSection from "@/components/home/DoctorsSection";
import GallerySection from "@/components/home/GallerySection";
import CTASection from "@/components/home/CTASection";
import FAQSection from "@/components/home/FAQSection";
import BlogSection from "@/components/home/BlogSection";
import BrandsSection from "@/components/home/BrandsSection";
import ContactSection from "@/components/home/ContactSection";
import JsonLd from "@/components/seo/JsonLd";
import { faqs } from "@/data/faq";
import { generatePageSEO, generateFAQSchema } from "@/utils/seo";

export const metadata = generatePageSEO({
  title: "Dentist in Wakad, Pune | Zircon Dental & Implant Studio",
  description:
    "Zircon Dental & Implant Studio in Wakad, Pune, opposite Phoenix Mall. Dental implants, smile design, root canal treatment and orthodontics. Call +91 75586 97707.",
  keywords: [
    "dentist wakad pune",
    "dental implants wakad pune",
    "dental clinic near phoenix mall wakad",
    "implant dentist pune",
    "zircon dental wakad",
  ],
  slug: "",
});

export default function Home() {
  return (
    <>
      {/* Matches the visible FAQSection exactly */}
      <JsonLd
        data={generateFAQSchema(
          faqs.map((f) => ({ question: f.question, answer: f.answer }))
        )}
      />
      <Layout>
        <HeroSection />
        <BrandsSection />
        <AboutSection />
        <TreatmentsSection />
        <PricingSection />


        <DoctorsSection />
        <GallerySection />
        <CTASection />
        <FAQSection />
        <BlogSection />
        <ContactSection />
      </Layout>
    </>
  );
}
