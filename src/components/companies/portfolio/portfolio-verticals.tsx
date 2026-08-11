"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/fade-in";
import { assets } from "@/lib/data";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

function SectionLabel({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <p
      className={cn(
        "text-sm font-semibold tracking-[0.22em] uppercase",
        light ? "text-[#C9A227]" : "text-primary"
      )}
    >
      {children}
    </p>
  );
}

export function PortfolioVerticals() {
  const reduceMotion = useReducedMotion();

  return (
    <>
      {/* Pan Masala — full-bleed editorial */}
      <section
        id="pan-masala"
        className="relative min-h-[88vh] overflow-hidden scroll-mt-36 md:scroll-mt-40"
        aria-labelledby="pan-masala-heading"
      >
        <div className="absolute inset-0">
          <Image
            src={assets.divisions.panMasala}
            alt=""
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,5,6,0.82)_0%,rgba(10,5,6,0.5)_50%,rgba(10,5,6,0.25)_100%)]" />
        </div>
        <div className="container-site relative z-10 flex min-h-[88vh] items-end py-20 md:py-28">
          <div className="container-content max-w-2xl">
            <FadeIn>
              <SectionLabel light>01 — Consumer Brands</SectionLabel>
              <h2
                id="pan-masala-heading"
                className="mt-5 font-[family-name:var(--font-playfair)] text-[clamp(2.5rem,5.5vw,4.25rem)] leading-[1.05] text-white"
              >
                Pan Masala
              </h2>
              <p className="mt-5 text-lg leading-[1.75] text-white/75">
                Red Rose Pan Masala and Unique Pan Masala represent one of the
                Group&apos;s oldest and most recognized businesses — built on
                craftsmanship, an in-house lab, and a distribution network trusted
                across South India.
              </p>
              <ul className="mt-8 space-y-3">
                {[
                  "Category-leading brands including 24 Carat, Boss & RR Gold",
                  "Extensive retail footprint across regional markets",
                  "In-house quality and perfumery standards",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-white/80"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A227]"
                      strokeWidth={2}
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <Button asChild size="lg" variant="secondary" className="mt-10">
                <Link href="/contact">
                  Partner With Us
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </Button>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* FMCG — split + collage */}
      <section
        id="fmcg"
        className="section-space scroll-mt-36 md:scroll-mt-40 bg-[#FFFCFA]"
        aria-labelledby="fmcg-heading"
      >
        <div className="container-site">
          <div className="container-content grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
            <FadeIn className="lg:col-span-5">
              <SectionLabel>02 — FMCG</SectionLabel>
              <h2
                id="fmcg-heading"
                className="mt-5 font-[family-name:var(--font-playfair)] text-[clamp(2.2rem,4.5vw,3.5rem)] leading-[1.08] text-[#1E1E1E]"
              >
                Flavours of
                <br />
                everyday trust.
              </h2>
              <p className="mt-6 text-lg leading-[1.75] text-[#6B7280]">
                Red Rose Home Industries crafts natural spices and everyday
                essentials from certified facilities — bringing Hyderabadi
                culinary heritage to kitchens across the region.
              </p>
              <div className="mt-8 space-y-4 border-l-2 border-primary/25 pl-5">
                <p className="font-[family-name:var(--font-playfair)] text-xl text-[#1E1E1E]">
                  RR Spices · Red Rose Mart · RR Roti Ghar
                </p>
                <p className="text-sm text-[#6B7280]">
                  Premium food products, neighbourhood retail, and accessible
                  meals under one consumer ecosystem.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.12} className="relative lg:col-span-7">
              <div className="relative mx-auto grid max-w-xl grid-cols-12 gap-4 lg:max-w-none">
                <div className="relative col-span-7 aspect-[3/4] overflow-hidden rounded-[1.5rem] shadow-[0_20px_50px_rgba(40,24,16,0.12)]">
                  <Image
                    src={assets.divisions.fmcg}
                    alt="RR Spices manufacturing"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 60vw, 35vw"
                  />
                </div>
                <div className="col-span-5 flex flex-col gap-4 pt-10">
                  <div className="relative aspect-square overflow-hidden rounded-[1.25rem] shadow-[0_14px_36px_rgba(40,24,16,0.1)]">
                    <Image
                      src={assets.whoWeAre.fmcgSpices}
                      alt="Spices"
                      fill
                      className="object-cover"
                      sizes="200px"
                    />
                  </div>
                  <div className="relative flex-1 overflow-hidden rounded-[1.25rem] bg-primary p-5 text-white shadow-[0_14px_36px_rgba(142,28,36,0.25)]">
                    <p className="font-[family-name:var(--font-playfair)] text-3xl">
                      100%
                    </p>
                    <p className="mt-2 text-sm text-white/75">
                      Natural masalas crafted with certified quality practices.
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Real Estate — magazine */}
      <section
        id="real-estate"
        className="section-space scroll-mt-36 md:scroll-mt-40 bg-[#F3EFE8]"
        aria-labelledby="real-estate-heading"
      >
        <div className="container-site">
          <div className="container-content">
            <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
              <FadeIn>
                <SectionLabel>03 — Real Estate</SectionLabel>
                <h2
                  id="real-estate-heading"
                  className="mt-5 max-w-2xl font-[family-name:var(--font-playfair)] text-[clamp(2.2rem,4.5vw,3.5rem)] leading-[1.08] text-[#1E1E1E]"
                >
                  Spaces designed to endure.
                </h2>
              </FadeIn>
              <FadeIn delay={0.1}>
                <p className="max-w-md text-[#6B7280] md:text-right">
                  Red Rose Constructions, RR Homes, and Red Rose Valley deliver
                  residential and commercial developments shaped by craftsmanship
                  and lasting value.
                </p>
              </FadeIn>
            </div>

            <div className="grid gap-5 md:grid-cols-12 md:gap-6">
              <FadeIn className="relative md:col-span-8">
                <div className="group relative aspect-[16/10] overflow-hidden rounded-[1.5rem]">
                  <Image
                    src={assets.whoWeAre.realEstateTower}
                    alt="Red Rose real estate development"
                    fill
                    className="object-cover transition duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 66vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6 md:p-8">
                    <p className="text-xs font-semibold tracking-[0.16em] text-white/70 uppercase">
                      Featured
                    </p>
                    <p className="mt-2 font-[family-name:var(--font-playfair)] text-2xl text-white md:text-3xl">
                      Landmark developments across Hyderabad
                    </p>
                  </div>
                </div>
              </FadeIn>
              <FadeIn delay={0.1} className="md:col-span-4">
                <div className="flex h-full flex-col gap-5">
                  <div className="relative aspect-[4/5] flex-1 overflow-hidden rounded-[1.5rem]">
                    <Image
                      src={assets.whoWeAre.realEstateResidence}
                      alt="Residential community"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="rounded-[1.5rem] border border-[#E8E0D6] bg-white p-6 shadow-[0_10px_30px_rgba(40,24,16,0.05)]">
                    <p className="font-[family-name:var(--font-playfair)] text-3xl text-primary">
                      ~5M
                    </p>
                    <p className="mt-2 text-sm text-[#6B7280]">
                      Square feet constructed in recent years across villas,
                      homes, and commercial complexes.
                    </p>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Hospitality — luxury immersive */}
      <section
        id="hospitality"
        className="relative min-h-[85vh] overflow-hidden scroll-mt-36 md:scroll-mt-40"
        aria-labelledby="hospitality-heading"
      >
        <div className="absolute inset-0">
          <Image
            src={assets.divisions.hospitality}
            alt=""
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[#12080a]/55" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(10,5,6,0.65)_100%)]" />
        </div>
        <div className="container-site relative z-10 flex min-h-[85vh] items-center py-24">
          <div className="container-content mx-auto max-w-3xl text-center">
            <FadeIn>
              <SectionLabel light>04 — Hospitality</SectionLabel>
              <h2
                id="hospitality-heading"
                className="mt-5 font-[family-name:var(--font-playfair)] text-[clamp(2.5rem,5.5vw,4.25rem)] leading-[1.05] text-white"
              >
                Celebrations of distinction.
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-[1.75] text-white/72">
                Red Rose Palace and Red Rose Valley venues host weddings,
                conventions, and corporate gatherings with world-class facilities
                and timeless hospitality.
              </p>
              <div className="mx-auto mt-10 flex max-w-lg flex-wrap justify-center gap-3">
                {[
                  "Premium Convention Halls",
                  "Event Management",
                  "Prime Locations",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm text-white/85 backdrop-blur-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Healthcare — dark / innovation */}
      <section
        id="healthcare"
        className="section-space scroll-mt-36 md:scroll-mt-40 bg-[#12080a] text-white"
        aria-labelledby="healthcare-heading"
      >
        <div className="container-site">
          <div className="container-content grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <FadeIn className="order-2 lg:order-1 lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
                <Image
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=80"
                  alt="Healthcare technology"
                  fill
                  className="object-cover opacity-90"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#12080a]/50 to-transparent" />
              </div>
            </FadeIn>
            <FadeIn delay={0.1} className="order-1 lg:order-2 lg:col-span-6">
              <SectionLabel light>05 — Healthcare</SectionLabel>
              <h2
                id="healthcare-heading"
                className="mt-5 font-[family-name:var(--font-playfair)] text-[clamp(2.2rem,4.5vw,3.5rem)] leading-[1.08]"
              >
                Precision that
                <br />
                protects care.
              </h2>
              <p className="mt-6 text-lg leading-[1.75] text-white/65">
                WIIZ Health Tech manufactures and supplies advanced ophthalmic
                and surgical equipment — engineered for durability, stability,
                and clinical confidence.
              </p>
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    title: "Medical Equipment",
                    body: "Surgical systems built for demanding environments.",
                  },
                  {
                    title: "Ophthalmic Solutions",
                    body: "Specialised technology for eye-care practitioners.",
                  },
                ].map((card) => (
                  <div
                    key={card.title}
                    className="rounded-[1.25rem] border border-white/12 bg-white/[0.04] p-5"
                  >
                    <p className="font-[family-name:var(--font-playfair)] text-xl">
                      {card.title}
                    </p>
                    <p className="mt-2 text-sm text-white/55">{card.body}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* LED — clean tech white */}
      <section
        id="led"
        className="section-space scroll-mt-36 md:scroll-mt-40 bg-white"
        aria-labelledby="led-heading"
      >
        <div className="container-site">
          <div className="container-content">
            <div className="mx-auto max-w-3xl text-center">
              <FadeIn>
                <SectionLabel>06 — LED & Electrical</SectionLabel>
                <h2
                  id="led-heading"
                  className="mt-5 font-[family-name:var(--font-playfair)] text-[clamp(2.2rem,4.5vw,3.5rem)] leading-[1.08] text-[#1E1E1E]"
                >
                  Light engineered for modern spaces.
                </h2>
                <p className="mx-auto mt-6 max-w-xl text-lg leading-[1.75] text-[#6B7280]">
                  WIIZ LED & Electricals delivers BIS & ISO registered lighting
                  solutions through advanced manufacturing and international
                  market experience.
                </p>
              </FadeIn>
            </div>

            <FadeIn delay={0.12} className="relative mx-auto mt-14 max-w-5xl">
              <div className="relative aspect-[21/9] overflow-hidden rounded-[1.5rem] border border-[#E8E0D6] bg-[#F8F4ED]">
                <Image
                  src={
                    "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&w=2000&q=80"
                  }
                  alt="LED lighting solutions"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 900px"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-white/30 via-transparent to-white/20" />
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  "LED Lighting Solutions",
                  "Modern Manufacturing",
                  "International Expertise",
                ].map((item, index) => (
                  <motion.div
                    key={item}
                    initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={
                      reduceMotion ? undefined : { opacity: 1, y: 0 }
                    }
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: 0.1 + index * 0.08,
                      ease,
                    }}
                    className="rounded-[1.25rem] border border-[#E8E0D6] bg-[#FFFCFA] px-5 py-6 text-center"
                  >
                    <p className="text-sm font-semibold tracking-[0.08em] text-[#1E1E1E] uppercase">
                      {item}
                    </p>
                  </motion.div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Social Impact — timeline story */}
      <section
        id="social-impact"
        className="section-space scroll-mt-36 md:scroll-mt-40 bg-[#F8F4ED]"
        aria-labelledby="social-impact-heading"
      >
        <div className="container-site">
          <div className="container-content">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <FadeIn className="lg:col-span-5">
                <SectionLabel>07 — Social Impact</SectionLabel>
                <h2
                  id="social-impact-heading"
                  className="mt-5 font-[family-name:var(--font-playfair)] text-[clamp(2.2rem,4.5vw,3.5rem)] leading-[1.08] text-[#1E1E1E]"
                >
                  Progress that
                  <br />
                  reaches communities.
                </h2>
                <p className="mt-6 text-lg leading-[1.75] text-[#6B7280]">
                  RR Charitable Trust advances education, healthcare access, and
                  community welfare — extending the Group&apos;s responsibility
                  beyond commerce.
                </p>
                <div className="relative mt-10 aspect-[4/5] max-w-sm overflow-hidden rounded-[1.5rem]">
                  <Image
                    src={assets.whoWeAre.communityImpact}
                    alt="Community impact"
                    fill
                    className="object-cover"
                    sizes="360px"
                  />
                </div>
              </FadeIn>

              <div className="relative lg:col-span-7 lg:pt-16">
                <div
                  aria-hidden
                  className="absolute top-4 bottom-4 left-4 w-px bg-gradient-to-b from-primary/40 via-[#E8E0D6] to-transparent md:left-5"
                />
                <ol className="space-y-8">
                  {[
                    {
                      title: "Education",
                      body: "Supporting learning opportunities for underserved communities.",
                    },
                    {
                      title: "Healthcare",
                      body: "Enabling access to care and wellness initiatives where it matters most.",
                    },
                    {
                      title: "Community Welfare",
                      body: "Programmes that strengthen dignity, opportunity, and belonging.",
                    },
                    {
                      title: "Sustainability",
                      body: "Responsible growth that considers people and place for the long term.",
                    },
                  ].map((item, index) => (
                    <motion.li
                      key={item.title}
                      initial={reduceMotion ? false : { opacity: 0, x: 20 }}
                      whileInView={
                        reduceMotion ? undefined : { opacity: 1, x: 0 }
                      }
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 0.55,
                        delay: index * 0.08,
                        ease,
                      }}
                      className="relative pl-12 md:pl-14"
                    >
                      <span className="absolute top-1 left-2.5 h-3.5 w-3.5 rounded-full border-2 border-primary bg-[#F8F4ED] md:left-3.5" />
                      <h3 className="font-[family-name:var(--font-playfair)] text-2xl text-[#1E1E1E]">
                        {item.title}
                      </h3>
                      <p className="mt-2 max-w-md text-[#6B7280]">{item.body}</p>
                    </motion.li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
