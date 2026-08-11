"use client";

import { useEffect, useState } from "react";
import { portfolioNavItems } from "@/lib/companies-data";
import { cn } from "@/lib/utils";

export function PortfolioStickyNav() {
  const [activeId, setActiveId] = useState<string>(portfolioNavItems[0].id);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const sectionIds = portfolioNavItems.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        "sticky top-[4.5rem] z-40 border-b transition-all duration-300 md:top-20",
        stuck
          ? "border-[#E8E0D6] bg-[#FFFCFA]/95 shadow-[0_8px_30px_rgba(40,24,16,0.06)] backdrop-blur-md"
          : "border-transparent bg-[#F8F4ED]"
      )}
    >
      <div className="container-site">
        <div className="container-content">
          <nav
            aria-label="Business verticals"
            className="-mx-1 flex gap-1 overflow-x-auto py-3.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {portfolioNavItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={cn(
                    "relative shrink-0 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition duration-300",
                    isActive
                      ? "bg-primary text-white shadow-[0_8px_20px_rgba(142,28,36,0.22)]"
                      : "text-[#6B7280] hover:bg-white hover:text-[#1E1E1E]"
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}
