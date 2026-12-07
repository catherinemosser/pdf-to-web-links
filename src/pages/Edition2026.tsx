import HeroSection from "@/components/HeroSection";
import ObjectivesSection from "@/components/ObjectivesSection";
import ScheduleSection from "@/components/ScheduleSection";
import WorkshopsSection from "@/components/WorkshopsSection";
import ProcesSection from "@/components/ProcesSection";
import PartnersSection from "@/components/PartnersSection";
import ContactSection from "@/components/ContactSection";
import AddressesSection from "@/components/AddressesSection";
import { Navbar, FooterSection } from "@/components/NavFooter";

const Edition2026 = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar archive />
      <div className="pt-16 bg-accent text-accent-foreground text-center py-3 text-sm font-medium">Archive — Programme de l'édition 2026</div>
      <HeroSection variant="cover" />
      <ObjectivesSection />
      <ScheduleSection />
      <WorkshopsSection />
      <ProcesSection />
      <PartnersSection />
      <AddressesSection />
      <ContactSection />
      <FooterSection year={2026} />
    </div>
  );
};

export default Edition2026;
