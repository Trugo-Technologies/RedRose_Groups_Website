import { AboutCommunityImpact } from "@/components/about/editorial/about-community-impact";
import { AboutDocumentaryJourney } from "@/components/about/editorial/about-documentary-journey";
import { AboutDrivesUs } from "@/components/about/editorial/about-drives-us";
import { AboutEditorialIntro } from "@/components/about/editorial/about-editorial-intro";
import { AboutEcosystem } from "@/components/about/editorial/about-ecosystem";
import { AboutFoundersDesk } from "@/components/about/editorial/about-founders-desk";
import { AboutLookingAhead } from "@/components/about/editorial/about-looking-ahead";
import { usePageTitle } from "@/pages/use-page-title";

export default function AboutPage() {
  usePageTitle("/about");

  return (
    <>
      <AboutEditorialIntro />
      <AboutFoundersDesk />
      <AboutDocumentaryJourney />
      <AboutEcosystem />
      <AboutDrivesUs />
      <AboutCommunityImpact />
      <AboutLookingAhead />
    </>
  );
}
