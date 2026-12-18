import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { CookieConsent } from "@/components/CookieConsent";
import { ChristmasDecoration } from "@/components/ChristmasDecoration";
// import { AmazonBlackFridayPopup } from "@/components/AmazonBlackFridayPopup";
import Season from "@/components/ui/Season";
import Music from "@/components/ui/Music";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = { 
  metadataBase: new URL("https://www.couponsbit.us"),
  title: {
    default: "Couponsbit — India's #1 Verified Coupon & Deal Platform",
    template: "%s | Couponsbit",
  },
  description:
    "Find verified coupons, promo codes and deals for 2000+ top stores in India. Save money on fashion, electronics, travel, food & more. Updated daily.",
  keywords: [
    "coupons",
    "coupon codes",
    "deals",
    "promo codes",
    "discount codes",
    "India coupons",
    "Amazon coupons",
    "Flipkart coupons",
    "Myntra coupons",
    "online shopping deals",
    "cashback offers",
  ],
  authors: [{ name: "Couponsbit" }],
  creator: "Couponsbit",
  publisher: "Couponsbit",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.couponsbit.us",
    siteName: "Couponsbit",
    title: "Couponsbit — India's #1 Verified Coupon & Deal Platform",
    description:
      "Find verified coupons, promo codes and deals for 2000+ top stores in India. Save money on fashion, electronics, travel, food & more.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Couponsbit — India's #1 Coupon Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Couponsbit — India's #1 Verified Coupon & Deal Platform",
    description:
      "Find verified coupons, promo codes and deals for 2000+ top stores in India.",
    images: ["/og-image.jpg"],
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <ChristmasDecoration />
        {/* HALLOWEEN_HIDDEN — uncomment to re-enable: <Season season="halloween" /> */}
        {/* HALLOWEEN_HIDDEN — uncomment to re-enable: <Music src="/horror-sound.mp3" volume={0.3} /> */}
        {children}
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-NVZL5CHP"
        />
        <Script
          id="gtm-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());`,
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
