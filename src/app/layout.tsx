import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { Analytics } from "@/components/Analytics";
import { ClickTracker } from "@/components/ClickTracker";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#102B40",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.brandName} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "المتحدة للصيانة",
    "صيانة تكييف",
    "تركيب تكييف",
    "فني تكييف",
    "صيانة تكييف بالزقازيق",
    "صيانة ثلاجات",
    "صيانة غسالات",
    "غسالات فوق اتوماتيك",
    "صيانة غسالات اطباق",
    "صيانة بوتاجازات",
    "صيانة افران بلت ان",
    "صيانة أجهزة منزلية بالشرقية",
    "تمديدات مواسير التكييف",
    "شحن فريون تكييف",
    "م. محمد علي صيانة",
  ],
  authors: [{ name: `${site.name} - إدارة ${site.engineer.name}` }],
  creator: site.name,
  publisher: site.name,
  formatDetection: {
    telephone: true,
  },
  verification: {
    google: "googlee3f60a9f7d45cd99",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title: `${site.brandName} | ${site.tagline}`,
    description: site.description,
    images: [
      {
        url: "/images/brand-signage.jpg",
        width: 1200,
        height: 800,
        alt: site.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.brandName} | ${site.tagline}`,
    description: site.description,
    images: ["/images/brand-signage.jpg"],
  },
  alternates: {
    canonical: site.url,
  },
  other: {
    "geo.region": "EG-SHR",
    "geo.placename": "الزقازيق",
    "geo.position": "30.5877;31.5020",
    "ICBM": "30.5877, 31.5020",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} h-full antialiased`}>
      <head>
        <meta name="google-site-verification" content="googlee3f60a9f7d45cd99" />
        <meta name="google-site-verification" content="pqyz2XrFY_rHWFtfijGNFX_QUnzEdl-tAyi46vlZ_Mk" />
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js');`,
          }}
        />
        <JsonLd data={organizationSchema} />
        <JsonLd data={websiteSchema} />
      </head>
      <body className="min-h-full flex flex-col bg-[#F3F5F4] text-[#263746] font-sans selection:bg-[#087F9B] selection:text-white overflow-x-hidden">
        <Header />
        <main className="flex-1 pb-16 sm:pb-0">{children}</main>
        <Footer />
        <FloatingActions />
        <Analytics />
        <ClickTracker />
      </body>
    </html>
  );
}
