import type { Metadata, Viewport } from "next";
import {
  Inter,
  Playfair_Display,
  Cormorant_Garamond,
  Geist,
} from "next/font/google";
import "@/styles/globals.css";
import { ImageKitProvider } from "@imagekit/next";
import { GoogleAnalytics } from "@next/third-parties/google";
import {
  SITE_URL,
  DEFAULT_OG_IMAGE,
  generateDentistSchema,
  generateOrganizationSchema,
  generateWebSiteSchema,
  generateDoctorSchemas,
} from "@/utils/seo";
import JsonLd from "@/components/seo/JsonLd";
import ClickTracker from "@/components/analytics/ClickTracker";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0d9488",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

// NOTE: canonical and openGraph.url are intentionally NOT set here.
// Setting them in the root layout makes every page inherit the homepage URL.
// Each page sets its own via generatePageSEO().
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Zircon Dental & Implant Studio | Dentist in Wakad, Pune",
    template: "%s | Zircon Dental Wakad, Pune",
  },
  description:
    "Zircon Dental & Implant Studio in Wakad, Pune — dental implants, smile design, root canal, orthodontics & oral surgery. Free consultation. Call +91 75586 97707.",
  keywords: [
    "dentist in wakad pune",
    "dental clinic wakad",
    "dental implants pune",
    "dental implants wakad",
    "dentist pimpri chinchwad",
    "dental implants cost pune",
    "zircon dental",
    "zircon dental wakad",
    "smile design pune",
    "root canal wakad",
    "orthodontics pune",
    "teeth whitening wakad",
    "dental clinic near phoenix mall wakad",
    "all on 4 implants pune",
    "crowns bridges pune",
    "oral surgery pune",
    "implantologist pune",
    "dr aakanksha lakde-anarase",
    "same day teeth pune",
    "full mouth rehabilitation pune",
  ],
  authors: [{ name: "Zircon Dental & Implant Studio", url: SITE_URL }],
  creator: "Zircon Dental & Implant Studio",
  publisher: "Zircon Dental & Implant Studio",
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Zircon Dental & Implant Studio",
    title: "Zircon Dental & Implant Studio | Dentist in Wakad, Pune",
    description:
      "Dental implants, smile design & complete dental care at Wakad, Pune. Free consultation available.",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        alt: "Zircon Dental & Implant Studio - Wakad, Pune",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zircon Dental & Implant Studio | Dentist in Wakad, Pune",
    description:
      "Dental implants & cosmetic dentistry in Wakad, Pune. Free consultation. Call +91 75586 97707.",
    images: [DEFAULT_OG_IMAGE],
    creator: "@zircondentalpune",
    site: "@zircondentalpune",
  },
  applicationName: "Zircon Dental & Implant Studio",
  category: "Healthcare, Dental",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={cn(
        inter.variable,
        playfair.variable,
        cormorant.variable,
        geist.variable,
        "font-sans"
      )}
      suppressHydrationWarning
    >
      <head>
        {/* Entity schema only — rendered once, site-wide.
            FAQ and breadcrumb schema belong on the pages that show them. */}
        <JsonLd data={generateDentistSchema()} />
        <JsonLd data={generateOrganizationSchema()} />
        <JsonLd data={generateWebSiteSchema()} />
        {generateDoctorSchemas().map((doc) => (
          <JsonLd key={doc["@id"]} data={doc} />
        ))}
      </head>
      <body className={inter.className}>
        <ImageKitProvider
          urlEndpoint={process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT!}
        >
          {children}
        </ImageKitProvider>
        <ClickTracker />
        {process.env.GA_ID && <GoogleAnalytics gaId={process.env.GA_ID} />}
      </body>
    </html>
  );
}