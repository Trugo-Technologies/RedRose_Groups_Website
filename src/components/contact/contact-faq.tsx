"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeader } from "@/components/ui/section-header";
import { contactFaqs } from "@/lib/contact-data";
import { cn } from "@/lib/utils";

export function ContactFaq() {
  return (
    <section className="section-space bg-bg-warm" aria-labelledby="faq-heading">
      <div className="container-site">
        <div className="container-content">
          <SectionHeader
            titleId="faq-heading"
            eyebrow="FAQ"
            title="Answers to common questions"
            description="Quick guidance before you reach out — so we can help you faster."
            align="center"
            className="mb-12"
          />

          <FadeIn>
            <Accordion.Root
              type="single"
              collapsible
              className="mx-auto max-w-3xl space-y-4"
            >
              {contactFaqs.map((faq, index) => (
                <Accordion.Item
                  key={faq.question}
                  value={`item-${index}`}
                  className="overflow-hidden rounded-[1.25rem] border border-border bg-surface shadow-[var(--shadow-soft)]"
                >
                  <Accordion.Header>
                    <Accordion.Trigger
                      className={cn(
                        "group flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-lg font-medium text-text-primary transition hover:text-primary",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-inset"
                      )}
                    >
                      <span className="font-[family-name:var(--font-playfair)]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className="h-5 w-5 shrink-0 text-text-secondary transition duration-300 group-data-[state=open]:rotate-180 group-data-[state=open]:text-primary"
                        strokeWidth={1.75}
                        aria-hidden
                      />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden">
                    <p className="border-t border-border px-6 py-5 text-base leading-[1.8] text-text-secondary">
                      {faq.answer}
                    </p>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
