"use client";

import { CertificationCard } from "@/components/companies/certification-card";
import { SectionHeader } from "@/components/ui/section-header";
import { groupCertifications } from "@/lib/companies-data";

export function CompaniesCertifications() {
  return (
    <section className="section-space bg-bg-cream" aria-labelledby="certs-heading">
      <div className="container-site">
        <div className="container-content">
          <SectionHeader
            titleId="certs-heading"
            eyebrow="Group Standards"
            title="Certifications that reinforce trust"
            description="Across the portfolio, RR companies operate with recognized quality frameworks — from food safety to manufacturing excellence."
            align="center"
            className="mb-14"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
            {groupCertifications.map((cert, index) => (
              <CertificationCard
                key={cert.name}
                name={cert.name}
                description={cert.description}
                image={cert.image}
                delay={index * 0.05}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
