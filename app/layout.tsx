import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { GoogleAnalytics } from '@next/third-parties/google'

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://saadkamal.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Saad Kamal Shaikh | Full Stack Developer in Karachi",
    template: "%s | Saad Kamal Shaikh",
  },
  description:
    "Saad Kamal Shaikh is a full stack developer in Karachi building online stores, web apps and SaaS products with Next.js, TypeScript and MongoDB. Available for freelance work.",
  keywords: [
    "Saad Kamal Shaikh",
    "Saad Kamal",
    "Full Stack Developer",
    "Next.js Developer",
    "Freelance Web Developer Pakistan",
    "Karachi Developer",
    "MERN Stack Developer",
  ],
  authors: [{ name: "Saad Kamal Shaikh", url: siteUrl }],
  creator: "Saad Kamal Shaikh",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
openGraph: {
  type: "website",
  url: siteUrl,
  title: "Saad Kamal Shaikh | Full Stack Developer",
  description:
    "Online stores, web apps and multi-user tools built with Next.js, TypeScript and MongoDB.",
  siteName: "Saad Kamal Shaikh Portfolio",
  locale: "en_US",
  images: [
    {
      url: "/open-graph.png",
      width: 1200,
      height: 630,
      alt: "Saad Kamal Shaikh - Full Stack Developer",
    },
  ],
},
twitter: {
  card: "summary_large_image",
  title: "Saad Kamal Shaikh | Full Stack Developer",
  description:
    "Online stores, web apps and multi-user tools built with Next.js, TypeScript and MongoDB.",
  images: ["/open-graph.png"],
},
  // After Search Console gives you the code, uncomment and paste it:
  verification: { google: "-tRjrFAT8T2NPSLZ_U6kOfaYn1zL6Zw6nps1YQrSY_c" },
  // Remove this block if you use app/favicon.ico instead:
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Saad Kamal Shaikh",
  alternateName: "Saad Kamal",
  url: siteUrl,
  jobTitle: "Full Stack Developer",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Karachi",
    addressCountry: "PK",
  },
  knowsAbout: ["Next.js", "React", "TypeScript", "Node.js", "MongoDB", "Tailwind CSS"],
  sameAs: [
    "https://github.com/The-Saadhere",
    "https://www.linkedin.com/in/the-saadhere",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${fraunces.variable} ${instrument.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <script src="https://pixel-pin.vercel.app/widget.js" data-project="MdSoorxzgZ" data-api="https://pixelpin.onrender.com/api" async></script>
        <Analytics />
        <GoogleAnalytics
        gaId={process.env.NEXT_PUBLIC_GA_ID!}
      />
        {children}
      </body>
    </html>
  );
}