import Script from "next/script";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Site001", // потом менять под каждую нишу
  description: "Sample site for USA/Europe audience",
  other: {
    language: "en",
    "geo.region": "US",
    "google-site-verification": "E6rmXQO73dGZABMjWbLwOcoyvzB3LJXEu_ZX_qlKLNk", // заменяем на свой код GSC
  },
  openGraph: {
    title: "Site001",
    description: "Sample site for USA/Europe audience",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Google Analytics */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-8XYPFGSKZK"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-8XYPFGSKZK');
          `}
        </Script>

        {children}
      </body>
    </html>
  );
}
