import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ManufactureAccordion from "@/components/ManufactureAccordion";
import WhyPartnerSection from "@/components/WhyPartnerSection";
import FaqSection from "@/components/FaqSection";
import PartnerCtaSection from "@/components/PartnerCtaSection";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";
import SectionReveal from "@/components/ui/SectionReveal";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F0E6] text-[#1F1A16]">
      <Header activePath="/" />
      
      <main className="flex-1 flex flex-col">
        <SectionReveal>
          <HeroSection />
        </SectionReveal>

        <SectionReveal withDivider={true}>
          <div className="w-full px-6 sm:px-8 md:px-[48px] py-16 sm:py-20 lg:py-24">
            <ManufactureAccordion />
          </div>
        </SectionReveal>

        <SectionReveal withDivider={true}>
          <WhyPartnerSection />
        </SectionReveal>

        <SectionReveal withDivider={true}>
          <FaqSection />
        </SectionReveal>

        <SectionReveal withDivider={true}>
          <PartnerCtaSection />
        </SectionReveal>
      </main>

      <Footer />
      <RevealObserver />
    </div>
  );
}








