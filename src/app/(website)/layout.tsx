import { Header } from "@/components/website/header";
import { Footer } from "@/components/website/footer";
import { TelegramButton } from "@/components/website/telegram-button";
import { WhatsAppButton } from "@/components/website/whatsapp-button";
import { contactDetails } from "@/lib/contact";
import { SITE_ORIGIN, siteUrl } from "@/lib/seo";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TravelAgency",
        "@id": `${SITE_ORIGIN}/#travel-agency`,
        name: "Superstar Travels Tours",
        url: SITE_ORIGIN,
        logo: siteUrl("/images/logo.webp"),
        email: contactDetails.email,
        telephone: contactDetails.sriLankaPhones[0].number,
        areaServed: { "@type": "Country", name: "Sri Lanka" },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_ORIGIN}/#website`,
        name: "Superstar Travels Tours",
        url: SITE_ORIGIN,
        publisher: { "@id": `${SITE_ORIGIN}/#travel-agency` },
        inLanguage: "en",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      {children}
      <Footer />
      <TelegramButton />
      <WhatsAppButton />
    </>
  );
}