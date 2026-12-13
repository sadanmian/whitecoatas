import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import WhatsAppFab from "@/components/site/WhatsAppFab";
import FerganaHero from "@/components/fergana/FerganaHero";
import FerganaDetails from "@/components/fergana/FerganaDetails";
import CampusReel from "@/components/fergana/CampusReel";
import FerganaMore from "@/components/fergana/FerganaMore";

export const metadata = {
  title:
    "Fergana Institute of Public Health (FMIPH) - MBBS in Uzbekistan | White Coat Abroad Studies",
  description:
    "Explore FMIPH, Uzbekistan: university overview, MBBS fee structure 2026-27, eligibility, documents, campus facilities, and career pathways for medical aspirants.",
};

export default function FerganaMedicalInstitutePage() {
  return (
    <>
      <SiteHeader />
      <FerganaHero />
      <FerganaDetails />
      <CampusReel />
      <FerganaMore />
      <SiteFooter credit="Photographs: Fergana Medical Institute of Public Health." cta={false} />
      <WhatsAppFab />
    </>
  );
}
