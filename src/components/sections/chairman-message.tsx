"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { FadeIn } from "@/components/ui/fade-in";
import { chairmanMessage } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

export function ChairmanMessage() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="section-space relative overflow-hidden bg-[#F8F4ED]"
      aria-labelledby="chairman-heading"
    >
      <div className="container-site relative">
        <div className="container-content">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <motion.div
              className="relative lg:col-span-4"
              initial={
                reduceMotion ? false : { opacity: 0, y: 28, scale: 0.96 }
              }
              whileInView={
                reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }
              }
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.75, ease }}
            >
              <div className="relative mx-auto max-w-xs overflow-hidden rounded-[1.5rem] border border-white bg-white p-2 shadow-[0_14px_40px_rgba(40,24,16,0.08)] lg:mx-0 lg:max-w-none">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem]">
                  <Image
                    src={chairmanMessage.image}
                    alt={`Portrait of ${chairmanMessage.name}, Chairman`}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 50vw, 28vw"
                  />
                </div>
              </div>
            </motion.div>

            <div className="lg:col-span-8">
              <FadeIn>
                <p className="text-sm font-semibold tracking-[0.22em] text-primary uppercase">
                  From Our Chairman
                </p>
                <h2
                  id="chairman-heading"
                  className="mt-4 font-[family-name:var(--font-playfair)] text-[clamp(1.9rem,3.5vw,2.75rem)] font-medium leading-[1.12] text-[#1E1E1E]"
                >
                  {chairmanMessage.name}
                </h2>
                <p className="mt-2 text-[0.95rem] tracking-wide text-[#6B7280]">
                  {chairmanMessage.role}, {chairmanMessage.organisation}
                </p>
              </FadeIn>

              <FadeIn delay={0.1} className="mt-8">
                <blockquote>
                  <p className="max-w-2xl font-[family-name:var(--font-playfair)] text-[clamp(1.25rem,2.5vw,1.65rem)] leading-[1.5] text-[#1E1E1E]">
                    “{chairmanMessage.shortMessage}”
                  </p>
                </blockquote>
              </FadeIn>

              <FadeIn delay={0.16} className="mt-8">
                <Link
                  href="/about#founders-desk"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-primary transition duration-300 hover:gap-3"
                >
                  Read Full Message
                  <ArrowRight
                    className="h-4 w-4 transition group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </Link>
              </FadeIn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
