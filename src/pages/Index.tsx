import HeroSection from "@/components/HeroSection";
import ObjectivesSection from "@/components/ObjectivesSection";
import ScheduleSection from "@/components/ScheduleSection";
import WorkshopsSection from "@/components/WorkshopsSection";
import ProcesSection from "@/components/ProcesSection";
import PartnersSection from "@/components/PartnersSection";
import ContactSection from "@/components/ContactSection";
import AddressesSection from "@/components/AddressesSection";
import { Navbar, FooterSection } from "@/components/NavFooter";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <ObjectivesSection />
      <ScheduleSection />
      <WorkshopsSection />
      <ProcesSection />
      <PartnersSection />
      <AddressesSection />
      <ContactSection />
      <FooterSection />
    </div>
  );
};

export default Index;
