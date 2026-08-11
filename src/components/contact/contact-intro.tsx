"use client";

import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";

const ease = [0.22, 1, 0.36, 1] as const;
const RED = "#A51E22";

export function ContactIntro() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-[#F9F6F1] via-[#F9F6F1] to-[#F0E4DE] pt-32 pb-14 md:pt-40 md:pb-16"
      aria-labelledby="contact-heading"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#A51E22]/[0.06] blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/4 h-40 w-40 rounded-full bg-[#C9A227]/[0.08] blur-3xl"
      />

      <div className="container-site relative">
        <div className="container-content">
          <motion.nav
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease }}
            aria-label="Breadcrumb"
            className="mb-8 text-sm text-[#6B7280]"
          >
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="transition hover:text-[#A51E22]">
                  Home
                </Link>
              </li>
              <li aria-hidden className="text-[#D4C4BA]">
                /
              </li>
              <li className="font-medium" style={{ color: RED }}>
                Contact
              </li>
            </ol>
          </motion.nav>

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.05, ease }}
                className="flex items-center gap-3"
              >
                <span
                  className="h-px w-8"
                  style={{ backgroundColor: RED }}
                  aria-hidden
                />
                <p
                  className="text-xs font-semibold tracking-[0.22em] uppercase"
                  style={{ color: RED }}
                >
                  Contact
                </p>
              </motion.div>

              <motion.h1
                id="contact-heading"
                initial={reduceMotion ? false : { opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.1, ease }}
                className="mt-5 max-w-xl font-[family-name:var(--font-playfair)] text-[clamp(2.4rem,5vw,3.75rem)] leading-[1.08] text-[#1D1D1D]"
              >
                Let&apos;s start a conversation.
              </motion.h1>

              <motion.p
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.18, ease }}
                className="mt-5 max-w-lg text-base leading-[1.75] text-[#5F6368] md:text-lg"
              >
                Whether it&apos;s a partnership, dealership, or a simple
                question — our Hyderabad team is ready to help.
              </motion.p>

              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.26, ease }}
                className="mt-8 flex flex-wrap gap-3"
              >
                <Button
                  asChild
                  size="sm"
                  className="rounded-full px-6 text-white"
                  style={{ backgroundColor: RED }}
                >
                  <a href="#enquiry-form">Send a Message</a>
                </Button>
                <Button
                  asChild
                  size="sm"
                  variant="outline-dark"
                  className="rounded-full border-[#E8D5CE] px-6 text-[#1D1D1D] hover:border-[#A51E22] hover:bg-[#A51E22] hover:text-white"
                >
                  <a href="#locations">View Locations</a>
                </Button>
              </motion.div>
            </div>

            <motion.aside
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease }}
              className="lg:col-span-5"
            >
              <div className="overflow-hidden rounded-[1.35rem] border border-[#E8D5CE] bg-white shadow-[0_16px_40px_rgba(40,24,16,0.07)]">
                <div
                  className="px-6 py-4 text-white"
                  style={{ backgroundColor: RED }}
                >
                  <p className="text-[0.65rem] font-semibold tracking-[0.18em] uppercase opacity-80">
                    Direct Line
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-playfair)] text-xl">
                    Hyderabad Desk
                  </p>
                </div>

                <div className="divide-y divide-[#F0E6DF] p-2">
                  <a
                    href="tel:+914029554000"
                    className="flex items-center gap-3.5 rounded-xl px-4 py-4 transition hover:bg-[#FFF8F6]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#A51E22]/[0.08] text-[#A51E22]">
                      <Phone className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <span>
                      <span className="block text-[0.65rem] font-semibold tracking-[0.12em] text-[#9CA3AF] uppercase">
                        Phone
                      </span>
                      <span className="mt-0.5 block text-sm font-semibold text-[#1D1D1D]">
                        +91 40295 54000
                      </span>
                    </span>
                  </a>

                  <a
                    href="mailto:response@rrmasala.com"
                    className="flex items-center gap-3.5 rounded-xl px-4 py-4 transition hover:bg-[#FFF8F6]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#A51E22]/[0.08] text-[#A51E22]">
                      <Mail className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.65rem] font-semibold tracking-[0.12em] text-[#9CA3AF] uppercase">
                        Email
                      </span>
                      <span className="mt-0.5 block truncate text-sm font-semibold text-[#1D1D1D]">
                        response@rrmasala.com
                      </span>
                    </span>
                  </a>

                  <div className="flex items-center gap-3.5 rounded-xl px-4 py-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#A51E22]/[0.08] text-[#A51E22]">
                      <MapPin className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <span>
                      <span className="block text-[0.65rem] font-semibold tracking-[0.12em] text-[#9CA3AF] uppercase">
                        Hours
                      </span>
                      <span className="mt-0.5 block text-sm font-semibold text-[#1D1D1D]">
                        Mon – Sat · 9 AM – 6 PM
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </div>
    </section>
  );
}
