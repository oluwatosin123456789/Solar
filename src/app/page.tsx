import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustSignals from "@/components/TrustSignals";
import ProblemSection from "@/components/ProblemSection";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import WhatsAppButton from "@/components/WhatsAppButton";

// Below-fold sections — code-split to reduce initial bundle
const Calculator = dynamic(() => import("@/components/Calculator"));
const CaseStudies = dynamic(() => import("@/components/CaseStudies"));
const Pricing = dynamic(() => import("@/components/Pricing"));
const Testimonials = dynamic(() => import("@/components/Testimonials"));
const BrandStory = dynamic(() => import("@/components/BrandStory"));
const FAQ = dynamic(() => import("@/components/FAQ"));
const CTASection = dynamic(() => import("@/components/CTASection"));
const Footer = dynamic(() => import("@/components/Footer"));

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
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
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
