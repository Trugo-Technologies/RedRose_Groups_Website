import { ContactFaq } from "@/components/contact/contact-faq";
import { ContactFinalCta } from "@/components/contact/contact-final-cta";
import { ContactFormSection } from "@/components/contact/contact-form-section";
import { ContactIntro } from "@/components/contact/contact-intro";
import { ContactLocations } from "@/components/contact/contact-locations";
import { QuickContactOptions } from "@/components/contact/quick-contact-options";
import { usePageTitle } from "@/pages/use-page-title";

export default function ContactPage() {
  usePageTitle("/contact");

  return (
    <>
      <ContactIntro />
      <ContactLocations />
      <ContactFormSection />
      <QuickContactOptions />
      <ContactFaq />
      <ContactFinalCta />
    </>
  );
}
