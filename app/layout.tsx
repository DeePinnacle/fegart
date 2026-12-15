import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import "leaflet/dist/leaflet.css";
import { cn } from "@/lib/utils";
import FloatingWhatsAppButton from "@/components/floating-whatsapp-button";
import Footer from "@/components/footer";
import SiteNavigation from "@/components/site-navigation";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const metadataBase = siteUrl ? new URL(siteUrl) : undefined;
const logoUrl = metadataBase
  ? new URL("/fegart-logo-2.png", metadataBase).toString()
  : undefined;

export const metadata: Metadata = {
  title: {
    default: "FEGART | Contemporary Artist in Abuja",
    template: "%s",
  },
  description:
    "Explore the contemporary artwork of Oghenefegor Harmony Akporero, the Abuja-based artist behind FEGART.",
  applicationName: "FEGART",
  metadataBase,
  authors: [{ name: "Oghenefegor Harmony Akporero" }],
  creator: "Oghenefegor Harmony Akporero",
  publisher: "FEGART",
  category: "Art",
  keywords: [
    "FEGART",
    "Oghenefegor Harmony Akporero",
    "Abuja artist",
    "Nigerian contemporary artist",
    "portrait artist Abuja",
    "art commissions Abuja",
  ],
  icons: {
    icon: [
      {
        url: "/fegart-logo-2.png",
        type: "image/png",
        sizes: "500x500",
      },
    ],
    apple: [
      {
        url: "/fegart-logo-2.png",
        type: "image/png",
        sizes: "500x500",
      },
    ],
  },
  openGraph: {
    title: "FEGART | Contemporary Artist in Abuja",
    description:
      "Discover contemporary drawings and paintings shaped by identity, culture, and emotion.",
    siteName: "FEGART",
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "FEGART | Contemporary Artist in Abuja",
    description:
      "Discover contemporary drawings and paintings shaped by identity, culture, and emotion.",
  },
  robots: {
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
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f3ed" },
    { media: "(prefers-color-scheme: dark)", color: "#100607" },
  ],
};

const artistStructuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Oghenefegor Harmony Akporero",
  alternateName: "FEGART",
  jobTitle: "Contemporary Artist",
  image: logoUrl,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Abuja",
    addressRegion: "Federal Capital Territory",
    addressCountry: "NG",
  },
  knowsAbout: [
    "Contemporary art",
    "Drawing",
    "Painting",
    "Portrait art",
    "African culture",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "scroll-smooth",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        inter.variable,
      )}
    >
      <body className="flex min-h-screen flex-col bg-[#100607] text-[#f8f3ed]">
        <a
          className="fixed left-4 top-4 z-[100] -translate-y-24 bg-[#f8f3ed] px-4 py-3 text-sm font-semibold text-[#100607] transition-transform focus:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e1556b]"
          href="#main-content"
        >
          Skip to main content
        </a>
        <SiteNavigation />
        <div className="flex-1" id="main-content" tabIndex={-1}>
          {children}
        </div>
        <Footer />
        <FloatingWhatsAppButton />
        <script
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(artistStructuredData),
          }}
          type="application/ld+json"
        />
      </body>
    </html>
  );
}
