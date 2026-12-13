import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import WhatsAppFab from "@/components/site/WhatsAppFab";
import FerganaHero from "@/components/fergana/FerganaHero";
import FerganaDetails from "@/components/fergana/FerganaDetails";
import CampusReel from "@/components/fergana/CampusReel";
import FerganaMore from "@/components/fergana/FerganaMore";
import { WA_MESSAGES, waLink } from "@/lib/whatsapp";

export const metadata = {
  title:
    "Fergana Institute of Public Health (FMIPH) - MBBS in Uzbekistan | White Coat Abroad Studies",
  description:
    "Explore FMIPH, Uzbekistan: university overview, MBBS fee structure 2026-27, eligibility, documents, campus facilities, and career pathways for medical aspirants.",
};

// The page's call to action, shown as the footer panel's headline row.
const FERGANA_CTA = {
  title: "Admissions open for 2026-27.",
  body: "Send your NEET score. We reply with the Fergana fee sheet and the next steps.",
  label: "Ask about Fergana",
  href: waLink(WA_MESSAGES.fergana),
};

export default function FerganaMedicalInstitutePage() {
  return (
    <>
      <SiteHeader />
      <FerganaHero />
      <FerganaDetails />
      <CampusReel />
      <FerganaMore />
      <SiteFooter credit="Photographs: Fergana Medical Institute of Public Health." cta={FERGANA_CTA} />
      <WhatsAppFab />
    </>
  );
}
