import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";

const siteUrl = "https://tokocoding.my.id";
const siteName = "Toko Coding";
const pixelId = "981536331084714";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  title: {
    default:
      "Toko Coding - Jasa Pembuatan Website Bisnis & UMKM Profesional",
    template: "%s | Toko Coding",
  },
  description:
    "Toko Coding adalah jasa pembuatan website bisnis, landing page UMKM, company profile, katalog produk, dan website custom. Website cepat, SEO friendly, mobile friendly, terhubung WhatsApp, dan siap untuk promosi iklan.",
  keywords: [
    "Toko Coding",
    "TokoCoding",
    "toko coding",
    "tokocoding",
    "jasa pembuatan website",
    "jasa buat website",
    "jasa website",
    "jasa website UMKM",
    "jasa website bisnis",
    "jasa landing page",
    "jasa landing page bisnis",
    "landing page UMKM",
    "website UMKM",
    "website bisnis",
    "website toko online",
    "website company profile",
    "website custom",
    "jasa web profesional",
    "jasa website murah",
    "jasa website Indonesia",
    "pembuatan website WhatsApp",
    "website untuk promosi iklan",
    "website cepat SEO friendly",
    "jasa website my.id",
  ],
  authors: [{ name: "Toko Coding", url: siteUrl }],
  creator: "Toko Coding",
  publisher: "Toko Coding",
  category: "Jasa Pembuatan Website",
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
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName,
    locale: "id_ID",
    title:
      "Toko Coding - Jasa Pembuatan Website Bisnis & UMKM Profesional",
    description:
      "Butuh website bisnis? Toko Coding melayani pembuatan landing page UMKM, company profile, katalog produk, dan website custom yang cepat, mobile friendly, SEO basic, dan terhubung WhatsApp.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Toko Coding - Jasa Pembuatan Website Bisnis dan UMKM",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Toko Coding - Jasa Pembuatan Website Bisnis & UMKM Profesional",
    description:
      "Jasa website bisnis, landing page UMKM, company profile, katalog produk, dan website custom yang cepat, SEO friendly, dan terhubung WhatsApp.",
    images: [
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200&auto=format&fit=crop",
    ],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#16a34a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
        />
      </head>

      <body>
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${pixelId}');
            fbq('track', 'PageView');
          `}
        </Script>

        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>

        {children}
      </body>
    </html>
  );
}
