import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import WhatsAppFab from "@/components/site/WhatsAppFab";
import Hero from "@/components/home/Hero";
import FactsStrip from "@/components/home/FactsStrip";
import CountryPicker from "@/components/home/CountryPicker";
import FeeList from "@/components/home/FeeList";
import Payments from "@/components/home/Payments";
import Commitments from "@/components/home/Commitments";
import Office from "@/components/home/Office";
import Faq from "@/components/home/Faq";
import Contact from "@/components/home/Contact";
import { DOMAIN, PHOTO_CREDIT, SITE_NAME } from "@/lib/content/site";

// Structured data (PLAN.md section 9). No ratings or reviews.
const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: SITE_NAME,
  url: DOMAIN,
  logo: `${DOMAIN}/logo-512.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Pinnacle Tower, Plot No. 8, near Advant Navis Business Park, Sector 142",
    addressLocality: "Noida",
    addressRegion: "Uttar Pradesh",
    postalCode: "201304",
    addressCountry: "IN",
  },
  telephone: "+91 95208 28685",
  openingHours: "Mo-Sa 11:00-18:00",
  geo: { "@type": "GeoCoordinates", latitude: 28.5006604, longitude: 77.4103084 },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <SiteHeader onHome />
      <Hero />
      <FactsStrip />
      <CountryPicker />
      <FeeList />
      <Payments />
      <Commitments />
      <Office />
      <Faq />
      <Contact />
      <SiteFooter credit={PHOTO_CREDIT} cta={false} />
      <WhatsAppFab />
    </>
  );
}
