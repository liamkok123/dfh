import Hero from "@/components/sections/hero";
import Services from "@/components/sections/services";
import ValuePoints from "@/components/sections/value-points";
import WhyUs from "@/components/sections/why-us";
import CtaStrip from "@/components/sections/cta-strip";
import Marquee from "@/components/ui/marquee";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Services />
      <ValuePoints />
      <WhyUs />
      <CtaStrip />
    </>
  );
}
