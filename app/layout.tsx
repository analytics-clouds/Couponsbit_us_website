import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { CookieConsent } from "@/components/CookieConsent";
// import { ChristmasDecoration } from "@/components/ChristmasDecoration";
// import { AmazonBlackFridayPopup } from "@/components/AmazonBlackFridayPopup";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL = "https://www.couponsbit.us";
const SITE_TITLE = "Couponsbit | Coupon Codes, Promo Codes & Deals for US Shoppers";
const SITE_DESCRIPTION =
  "Find coupon codes, promo codes and deals for popular stores in the US, across travel, electronics, fashion, software, food and more.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
  },
  description: SITE_DESCRIPTION,
  applicationName: "Couponsbit",
  authors: [{ name: "Couponsbit" }],
  creator: "Couponsbit",
  publisher: "Couponsbit",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Couponsbit",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: "@couponsbit",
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
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.png",
  },
  verification: {
    yandex: "89a5dbaf5c105e41",
    other: {
      "naver-site-verification": "dab552cf9eb135ddea1cb4cd4a07c0b92ff7f355",
      "google-adsense-account": "ca-pub-7016039013517591",
    },
  },
};

// Sitewide schema: sirf yahin rakho, store pages me WebSite/Organization mat rakho
const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Couponsbit",
      description: SITE_DESCRIPTION,
      inLanguage: "en-US",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Couponsbit",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: "https://res.cloudinary.com/couponsbit/image/upload/v1781775924/couponsbit-logo_kxqyir.webp",
        width: 200,
        height: 60,
      },
      description:
        "Couponsbit is a US coupon and deals website that helps shoppers find promo codes, coupon codes and discount codes from popular stores across fashion, electronics, travel, software, food and more.",
      areaServed: { "@type": "Country", name: "United States" },
      knowsAbout: [
        "Coupon Codes",
        "Promo Codes",
        "Discount Codes",
        "Online Shopping Deals",
        "Seasonal Sales",
        "Affiliate Offers",
      ],
      email: "support.couponsbit@gmail.com",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "support.couponsbit@gmail.com",
        availableLanguage: "English",
        areaServed: "US",
      },
      // Same profiles as the footer (components/Footer.tsx)
      sameAs: [
        "https://www.facebook.com/people/Couponsbit/61596112703314/",
        "https://www.instagram.com/couponsbit_/",
        "https://x.com/Couponsbit26",
        "https://www.youtube.com/channel/UCr9e22fOvzGJQ4HG7lsKYyg",
        "https://www.linkedin.com/company/couponsbit/",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-US">
      <body className={`${inter.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(siteSchema).replace(/</g, "\\u003c"),
          }}
        />
        {/* <ChristmasDecoration /> */}
        {children}
        <Script
          id="gtm"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-NVZL5CHP');`,
          }}
        />
        <Script
          id="microsoft-clarity"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","z16flevjh0");`,
          }}
        />
        <SpeedInsights />
        {/* <AmazonBlackFridayPopup /> */}
        <CookieConsent />
      </body>
    </html>
  );
}