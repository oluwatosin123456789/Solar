import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustSignals from "@/components/TrustSignals";
import ProblemSection from "@/components/ProblemSection";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import Calculator from "@/components/Calculator";
import CaseStudies from "@/components/CaseStudies";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import BrandStory from "@/components/BrandStory";
import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustSignals />
      <ProblemSection />
      <Services />
      <HowItWorks />
      <Calculator />
      <CaseStudies />
      <Pricing />
      <Testimonials />
      <BrandStory />
      <FAQ />
      <CTASection />
      <Footer />
      <WhatsAppButton />
    </>
  );
}
