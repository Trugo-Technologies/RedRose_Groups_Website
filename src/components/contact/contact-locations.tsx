"use client";

import { useState } from "react";
import { ExternalLink, MapPin, Phone } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/fade-in";
import { contactOffices } from "@/lib/contact-data";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;
const RED = "#A51E22";

const locations = contactOffices.filter(
  (office) => office.embedUrl && office.mapsUrl
);

export function ContactLocations() {
  const reduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState(locations[0]?.id ?? "corporate");
  const active = locations.find((l) => l.id === activeId) ?? locations[0];

  if (!active) return null;

  return (
    <section
      id="locations"
      className="section-space scroll-mt-28 bg-white"
      aria-labelledby="locations-heading"
    >
      <div className="container-site">
        <div className="container-content">
          <FadeIn className="mb-10 max-w-2xl md:mb-12">
            <p
              className="text-sm font-semibold tracking-[0.22em] uppercase"
              style={{ color: RED }}
            >
              Our Locations
            </p>
            <h2
              id="locations-heading"
              className="mt-4 font-[family-name:var(--font-playfair)] text-[clamp(2rem,4vw,3rem)] text-[#1D1D1D]"
            >
              Find us in Hyderabad
            </h2>
          </FadeIn>

          <div className="overflow-hidden rounded-[1.5rem] border border-[#E8D5CE] bg-[#F9F6F1] shadow-[0_16px_48px_rgba(40,24,16,0.06)]">
            {/* Location tabs */}
            <div className="flex flex-wrap gap-2 border-b border-[#E8D5CE] bg-white/70 p-4 md:p-5">
              {locations.map((location) => {
                const isActive = location.id === activeId;
                return (
                  <button
                    key={location.id}
                    type="button"
                    onClick={() => setActiveId(location.id)}
                    className={cn(
                      "rounded-full px-5 py-2.5 text-sm font-medium transition duration-300",
                      isActive
                        ? "bg-[#A51E22] text-white shadow-[0_8px_20px_rgba(165,30,34,0.25)]"
                        : "bg-white text-[#5F6368] ring-1 ring-[#E8D5CE] hover:text-[#A51E22]"
                    )}
                  >
                    {location.title}
                  </button>
                );
              })}
            </div>

            <div className="grid lg:grid-cols-12">
              {/* Map */}
              <motion.div
                key={active.id + "-map"}
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, ease }}
                className="relative aspect-[16/11] lg:col-span-7 lg:aspect-auto lg:min-h-[420px]"
              >
                <iframe
                  title={`${active.title} map`}
                  src={active.embedUrl ?? undefined}
                  className="absolute inset-0 h-full w-full border-0 grayscale-[20%] contrast-[1.05]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/5"
                />
              </motion.div>

              {/* Details */}
              <motion.div
                key={active.id + "-info"}
                initial={reduceMotion ? false : { opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, ease }}
                className="flex flex-col justify-between p-7 md:p-9 lg:col-span-5"
              >
                <div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#A51E22]/[0.08] text-[#A51E22]">
                    <MapPin className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <h3 className="mt-5 font-[family-name:var(--font-playfair)] text-2xl text-[#1D1D1D] md:text-[1.75rem]">
                    {active.title}
                  </h3>
                  <address className="mt-4 not-italic text-base leading-[1.8] text-[#5F6368]">
                    {active.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>

                  {active.phone ? (
                    <a
                      href={active.phoneHref ?? undefined}
                      className="mt-6 inline-flex items-center gap-2.5 font-medium text-[#1D1D1D] transition hover:text-[#A51E22]"
                    >
                      <Phone className="h-4 w-4 text-[#A51E22]" strokeWidth={1.75} />
                      {active.phone}
                    </a>
                  ) : null}
                </div>

                <div className="mt-8">
                  <Button asChild className="w-full sm:w-auto" style={{ backgroundColor: RED }}>
                    <a
                      href={active.mapsUrl ?? "#"}
                      target="_blank"
                      rel="noreferrer"
                      className="text-white"
                    >
                      Open in Google Maps
                      <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
                    </a>
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Compact support strip (replaces removed cards) */}
          <FadeIn delay={0.1} className="mt-8">
            <div className="grid gap-4 rounded-[1.25rem] border border-[#E8D5CE] bg-[#F9F6F1] p-6 sm:grid-cols-3 sm:gap-6 md:p-7">
              <div>
                <p className="text-[0.65rem] font-semibold tracking-[0.14em] text-[#A51E22] uppercase">
                  Email
                </p>
                <a
                  href="mailto:response@rrmasala.com"
                  className="mt-1.5 block font-medium text-[#1D1D1D] hover:text-[#A51E22]"
                >
                  response@rrmasala.com
                </a>
              </div>
              <div>
                <p className="text-[0.65rem] font-semibold tracking-[0.14em] text-[#A51E22] uppercase">
                  Website
                </p>
                <a
                  href="https://www.redrosegroup.in"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1.5 block font-medium text-[#1D1D1D] hover:text-[#A51E22]"
                >
                  www.redrosegroup.in
                </a>
              </div>
              <div>
                <p className="text-[0.65rem] font-semibold tracking-[0.14em] text-[#A51E22] uppercase">
                  Working Hours
                </p>
                <p className="mt-1.5 font-medium text-[#1D1D1D]">
                  Mon – Sat · 9:00 AM – 6:00 PM
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
