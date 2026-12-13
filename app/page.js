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
import { PHOTO_CREDIT } from "@/lib/content/site";

export default function Home() {
  return (
    <>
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
      <SiteFooter credit={PHOTO_CREDIT} />
      <WhatsAppFab />
    </>
  );
}
