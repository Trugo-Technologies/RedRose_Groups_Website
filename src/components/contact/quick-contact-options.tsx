"use client";

import Link from "next/link";
import {
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  type LucideIcon,
} from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { quickContacts } from "@/lib/contact-data";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
};

const RED = "#A51E22";

export function QuickContactOptions() {
  return (
    <section
      className="border-y border-[#E8D5CE] bg-white py-10 md:py-12"
      aria-labelledby="quick-heading"
    >
      <div className="container-site">
        <div className="container-content">
          <FadeIn>
            <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p
                  className="text-xs font-semibold tracking-[0.2em] uppercase"
                  style={{ color: RED }}
                >
                  Quick Contact
                </p>
                <h2
                  id="quick-heading"
                  className="mt-1.5 font-[family-name:var(--font-playfair)] text-xl text-[#1D1D1D] md:text-2xl"
                >
                  Reach us faster
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-3">
              {quickContacts.map((item) => {
                const Icon = iconMap[item.icon] ?? Phone;
                const external = item.href.startsWith("http");
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                    className={cn(
                      "group flex items-center gap-3 rounded-xl border border-[#E8D5CE] bg-[#F9F6F1] px-3.5 py-3 transition duration-300",
                      "hover:border-[#A51E22]/30 hover:bg-[#FFF8F6]"
                    )}
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#A51E22] ring-1 ring-[#E8D5CE] transition group-hover:bg-[#A51E22] group-hover:text-white group-hover:ring-[#A51E22]">
                      <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-[#1D1D1D]">
                        {item.title}
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-[#6B7280]">
                        {item.description}
                      </span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
