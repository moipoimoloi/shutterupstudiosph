import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter, Montserrat } from "next/font/google";
import { SmoothScroll } from "@/components/smooth-scroll";
import "./globals.css";

const serif = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Montserrat({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600"],
  display: "swap",
});

const SITE_URL = "https://shutterupstudiosph.com";
const SITE_NAME = "Shutter UP Studios by AJ Manabat";
const DESCRIPTION =
  "Wedding, birthday, debut, and event photography & videography in San Fernando, Pampanga. Led by AJ Manabat — capturing moments, creating memories.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Photography & Videography`,
    template: "%s · Shutter UP Studios",
  },
  description: DESCRIPTION,
  keywords: [
    "photography San Fernando",
    "Pampanga photographer",
    "wedding photographer Philippines",
    "debut photographer",
    "event videographer Pampanga",
    "AJ Manabat",
    "Shutter UP Studios",
  ],
  authors: [{ name: "AJ Manabat" }],
  creator: "AJ Manabat",
  publisher: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Photography & Videography`,
    description: DESCRIPTION,
    images: [
      {
        url: "/Samples/wedding-1.jpg",
        width: 1600,
        height: 1067,
        alt: "Wedding photography by Shutter UP Studios",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Photography & Videography`,
    description: DESCRIPTION,
    images: ["/Samples/wedding-1.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: { icon: "/logo-light.png", apple: "/logo-light.png" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#efeff1" },
    { media: "(prefers-color-scheme: dark)", color: "#10100e" },
  ],
  width: "device-width",
  initialScale: 1,
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ProfessionalService"],
  name: SITE_NAME,
  alternateName: "Shutter UP Studios",
  url: SITE_URL,
  image: `${SITE_URL}/Samples/wedding-1.jpg`,
  logo: `${SITE_URL}/logo-light.png`,
  description: DESCRIPTION,
  founder: { "@type": "Person", name: "AJ Manabat" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "San Fernando",
    addressRegion: "Pampanga",
    addressCountry: "PH",
  },
  email: "ajlouissemanabat0@gmail.com",
  telephone: "+63-994-819-3170",
  priceRange: "₱₱",
  areaServed: { "@type": "Country", name: "Philippines" },
  sameAs: ["https://www.facebook.com/ShutterupStudios08"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-PH"
      className={`${serif.variable} ${sans.variable} ${display.variable}`}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/Samples/wedding-1.jpg"
          fetchPriority="high"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
