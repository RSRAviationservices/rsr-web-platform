// app/layout.tsx
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Toaster } from "./components/ui/sonner";
import AnalyticsTracker from "./components/common/AnalyticsTracker";
import Snowfall from "./components/common/Snowfall";
import { GoogleAnalytics } from "@next/third-parties/google";
import { SITE_NAME, SITE_SHORT_NAME, SITE_URL } from "./lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
// Each page sets its own title and description. Open Graph and Twitter titles
// are left unset here so Next.js copies them from the resolved page title.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_SHORT_NAME,
    template: `%s | ${SITE_SHORT_NAME}`,
  },
  applicationName: SITE_NAME,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
  },
  twitter: {
    card: "summary_large_image",
  },
  verification: {
    google: "4kvmsaTVt8ylx7VRWQ0qxAY19TXNwMyv0QV8j4l0X-0",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: "RSR Aviation",
      url: SITE_URL,
      logo: `${SITE_URL}/images/logo.png`,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      alternateName: "RSR Aviation",
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} antialiased bg-white`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Providers>
          <AnalyticsTracker />
          <Snowfall />
          {children}
        </Providers>
        <Toaster richColors/>
      </body>
      <GoogleAnalytics gaId="G-QKX9X18902" />
    </html>
  );
}
