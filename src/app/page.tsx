import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { OpportunitiesGrid } from "@/components/opportunities-grid";
import { HowItWorks } from "@/components/how-it-works";
import { TrustSection } from "@/components/trust-section";
import { FAQSection } from "@/components/faq-section";
import { CTASection } from "@/components/cta-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col">
        <HeroSection />
        <OpportunitiesGrid />
        <HowItWorks />
        <TrustSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
