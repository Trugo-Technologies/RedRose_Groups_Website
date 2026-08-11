import { About } from "@/components/sections/about";
import { ChairmanMessage } from "@/components/sections/chairman-message";
import { ContactCta } from "@/components/sections/contact-cta";
import { Hero } from "@/components/sections/hero";
import { HowWeCreateValue } from "@/components/sections/how-we-create-value";
import { LatestNews } from "@/components/sections/latest-news";
import { Leadership } from "@/components/sections/leadership";
import { OurImpact } from "@/components/sections/our-impact";
import { SignatureBand } from "@/components/sections/signature-band";
import { Testimonials } from "@/components/sections/testimonials";
import { Timeline } from "@/components/sections/timeline";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { usePageTitle } from "@/pages/use-page-title";

export default function HomePage() {
  usePageTitle("/");

  return (
    <>
      <Hero />
      <About />
      <OurImpact />
      <SignatureBand />
      <HowWeCreateValue />
      <WhyChooseUs />
      <Timeline />
      <ChairmanMessage />
      <Leadership />
      <Testimonials />
      <LatestNews />
      <ContactCta />
    </>
  );
}
