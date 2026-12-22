import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { displayFont, bodyFont } from "@/lib/fonts";
import "@/styles/globals.css";
import "@/styles/animations.css";
import { AudioProvider } from "@/components/audio/AudioProvider";
import { MiniPlayer } from "@/components/audio/MiniPlayer";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollIndicator } from "@/components/layout/ScrollIndicator";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { WaveformWorld } from "@/components/three/WaveformWorld";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: {
    default: `${site.name} — Music, Sound & Audio Production`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  metadataBase: new URL("https://sylvasounds.com"),
  icons: {
    icon: [{ url: "/icon.png", sizes: "192x192", type: "image/png" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: site.name,
    description: site.description,
    type: "website",
    locale: "en_US",
    siteName: site.name,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SYLVA SOUNDS — From Silence to Experience",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#f4efe6",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-W3M4KSQZ"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <Script id="google-tag-manager" strategy="beforeInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-W3M4KSQZ');`}
        </Script>
        <AudioProvider>
          <SmoothScroll>
            <WaveformWorld />
            <Navbar />
            <ScrollIndicator />
            <main className="relative z-10">{children}</main>
            <Footer />
            <MiniPlayer />
          </SmoothScroll>
        </AudioProvider>

        <Script
          id="aisensy-wa-widget"
          src="https://d3mkw6s8thqya7.cloudfront.net/2.0.2/integration-plugin.js"
          integrity="sha384-quBor6vAa3dfvXj2aiOyOs18/o5XjyWSYjI0s2hkMxedOi32cB5t6bNHaikbPTvf"
          crossOrigin="anonymous"
          strategy="afterInteractive"
          {...({ "widget-id": "aabzab" } as any)}
        />
      </body>
    </html>
  );
}
