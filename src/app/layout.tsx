import type { Metadata } from "next";
import { DM_Sans, Lora } from "next/font/google";

import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/navigation/navbar";
import { SiteJsonLd } from "@/components/seo/json-ld";
import { ThemeProvider } from "@/providers/theme-provider";
import { siteConfig } from "@/lib/site";

import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "KUDO — Good ideas deserve good websites",
    template: "%s — KUDO",
  },
  description: siteConfig.description,
  applicationName: "KUDO",
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: "KUDO",
    title: "KUDO — Good ideas deserve good websites",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "KUDO — Good ideas deserve good websites",
    description: siteConfig.description,
  },
  category: "Web design",
  creator: "KUDO",
  publisher: "KUDO",
  authors: [{ name: "KUDO", url: siteConfig.url }],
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
  formatDetection: { telephone: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-NG"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${dmSans.variable} ${lora.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '29830172779936065');
fbq('track', 'PageView');`,
          }}
        />
        <noscript>
          {/* Meta's pixel is a 1×1 tracking image, not a content image. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=29830172779936065&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
      </head>
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <ThemeProvider>
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-xl focus:bg-band focus:px-3 focus:py-2 focus:text-on-band"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="content" className="flex-1">
            {children}
          </main>
          <Footer />
          <SiteJsonLd />
        </ThemeProvider>
      </body>
    </html>
  );
}
