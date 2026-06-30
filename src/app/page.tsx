import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { IllusionGallery } from "@/components/sections/IllusionGallery";
import { HologramCards } from "@/components/sections/HologramCards";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { CTASection } from "@/components/sections/CTASection";
import { ShaderBackgroundClient } from "@/components/canvas/ShaderBackgroundClient";

export default function Home() {
  return (
    <>
      <ShaderBackgroundClient />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <IllusionGallery />
        <HologramCards />
        <FeaturesSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
