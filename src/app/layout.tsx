import type { Metadata } from "next";
import { Mr_Dafoe, Poppins } from "next/font/google";
import { SessionProvider } from "next-auth/react";
import { SITE_ORIGIN } from "@/lib/seo";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap"
});

const script = Mr_Dafoe({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: "Sri Lanka Tours & Holiday Packages",
    template: "%s | Superstar Travels Tours",
  },
  description:
    "Discover Sri Lanka with locally guided private tours and holiday packages. Explore cultural sites, hill country, wildlife, and beaches with Superstar Travels Tours.",
  applicationName: "Superstar Travels Tours",
  openGraph: {
    type: "website",
    siteName: "Superstar Travels Tours",
    locale: "en_US",
    title: "Sri Lanka Tours & Holiday Packages",
    description:
      "Discover Sri Lanka with locally guided private tours and holiday packages.",
    images: ["/images/social-media-banner.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sri Lanka Tours & Holiday Packages",
    description:
      "Discover Sri Lanka with locally guided private tours and holiday packages.",
    images: ["/images/social-media-banner.png"],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/favicon.ico?v=2"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${poppins.variable} ${script.variable}`}>
      <body className="font-[family-name:var(--font-sans)] antialiased">
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}
