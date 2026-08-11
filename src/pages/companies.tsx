import { PortfolioCta } from "@/components/companies/portfolio/portfolio-cta";
import { PortfolioHero } from "@/components/companies/portfolio/portfolio-hero";
import { PortfolioIntro } from "@/components/companies/portfolio/portfolio-intro";
import { PortfolioPresence } from "@/components/companies/portfolio/portfolio-presence";
import { PortfolioTimeline } from "@/components/companies/portfolio/portfolio-timeline";
import { PortfolioVerticals } from "@/components/companies/portfolio/portfolio-verticals";
import { usePageTitle } from "@/pages/use-page-title";

export default function CompaniesPage() {
  usePageTitle("/companies");

  return (
    <>
      <PortfolioHero />
      <PortfolioIntro />
      <PortfolioVerticals />
      <PortfolioTimeline />
      <PortfolioPresence />
      <PortfolioCta />
    </>
  );
}
