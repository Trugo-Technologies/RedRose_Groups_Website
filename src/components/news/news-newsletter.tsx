"use client";

import { FormEvent, useState } from "react";
import { FadeIn } from "@/components/ui/fade-in";
import { Button } from "@/components/ui/button";

const RED = "#A51E22";

export function NewsNewsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  }

  return (
    <section
      className="section-space relative overflow-hidden bg-gradient-to-b from-[#F5EEE8] to-[#EFE0D8]"
      aria-labelledby="newsletter-heading"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 top-10 h-56 w-56 rounded-full bg-[#A51E22]/[0.08] blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 bottom-0 h-48 w-48 rounded-full bg-[#C9A227]/[0.12] blur-3xl"
      />

      <div className="container-site relative">
        <div className="container-content">
          <FadeIn>
            <div className="relative overflow-hidden rounded-[1.75rem] border border-[#E8D5CE] bg-gradient-to-br from-white via-[#FFFCFA] to-[#F8EDE8] px-6 py-12 shadow-[0_16px_48px_rgba(165,30,34,0.08)] sm:px-10 md:px-16 md:py-16">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#A51E22]/[0.07]"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-20 left-10 h-40 w-40 rounded-full bg-[#C9A227]/[0.1]"
              />

              <div className="relative mx-auto max-w-2xl text-center">
                <p
                  className="text-sm font-semibold tracking-[0.22em] uppercase"
                  style={{ color: RED }}
                >
                  Newsletter
                </p>
                <h2
                  id="newsletter-heading"
                  className="mt-4 font-[family-name:var(--font-playfair)] text-[clamp(2rem,4vw,3rem)] text-[#1D1D1D]"
                >
                  Never Miss A Story
                </h2>
                <p className="mt-5 text-lg leading-[1.75] text-[#5F6368]">
                  Receive the latest company updates, CSR initiatives, leadership
                  articles, and business milestones directly in your inbox.
                </p>

                {submitted ? (
                  <p className="mt-8 text-base font-medium text-[#1D1D1D]">
                    Thank you — you&apos;re on the list.
                  </p>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center"
                  >
                    <label htmlFor="news-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="news-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your email address"
                      className="h-12 w-full rounded-full border border-[#E8D5CE] bg-white px-5 text-[#1D1D1D] outline-none transition focus:border-[#A51E22]/40 focus:ring-2 focus:ring-[#A51E22]/15 sm:max-w-sm"
                    />
                    <Button
                      type="submit"
                      className="h-12 shrink-0 rounded-full px-8 text-white"
                      style={{ backgroundColor: RED }}
                    >
                      Subscribe
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
