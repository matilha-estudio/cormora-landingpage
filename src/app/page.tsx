import { HeroImageReadyProvider } from "@/components/providers/HeroImageReadyProvider";
import { HeroSection } from "@/components/sections/HeroSection";
import { LandingFooter } from "@/components/sections/LandingFooter";
import { Section1 } from "@/components/sections/Section1";
import { Section2 } from "@/components/sections/Section2";
import { Section3 } from "@/components/sections/Section3";
import { Section4 } from "@/components/sections/Section4";
import { landing } from "@/content/landing";

export default function Home() {
  return (
    <HeroImageReadyProvider>
      <main
        id="conteudo-principal"
        tabIndex={-1}
        className="bg-background relative m-0 flex flex-1 flex-col border-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <HeroSection content={landing.hero} />
        <Section1 id="section-1" content={landing.section1} />
        <Section2 id="section-2" content={landing.section2} />
        <Section3 id="section-3" content={landing.section3} />
        <Section4 id="section-4" content={landing.section4} />
        <LandingFooter content={landing.footer} />
      </main>
    </HeroImageReadyProvider>
  );
}
