import { Navbar } from "@/components/Navbar";
import { Hero } from "@/sections/Hero";
import { Programs } from "@/sections/Programs";
import { Transformations } from "@/sections/Transformations";
import { Testimonials } from "@/sections/Testimonials";
import { LeadCapture } from "@/sections/LeadCapture";
import { Footer } from "@/sections/Footer";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { ExitIntentPopup } from "@/components/ExitIntentPopup";
import { MobileStickyCTA } from "@/components/MobileStickyCTA";

export default function Home() {
  return (
    <main className="min-h-screen bg-background flex flex-col items-center relative pb-20 md:pb-0">
      <Navbar />

      <Hero />
      <Programs />
      <Transformations />
      <Testimonials />
      <LeadCapture />
      <Footer />

      <WhatsAppCTA />
      <MobileStickyCTA />
      <ExitIntentPopup />
    </main>
  );
}
