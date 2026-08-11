"use client";

import Image from "next/image";
import { FadeIn } from "@/components/ui/fade-in";
import type { CompanyCertification } from "@/lib/companies-data";
import { cn } from "@/lib/utils";

export function CertificationCard({
  name,
  description,
  image,
  delay = 0,
  className,
}: CompanyCertification & {
  image?: string;
  delay?: number;
  className?: string;
}) {
  return (
    <FadeIn delay={delay} className={cn(className)}>
      <article className="group flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-border bg-surface p-6 shadow-[var(--shadow-soft)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)]">
        {image ? (
          <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-[1.25rem]">
            <Image
              src={image}
              alt=""
              fill
              loading="lazy"
              className="object-cover transition duration-300 ease-out group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 20vw"
            />
            <div className="absolute inset-0 bg-black/0 transition duration-300 group-hover:bg-black/10" />
          </div>
        ) : (
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/8 font-[family-name:var(--font-playfair)] text-lg font-bold text-primary">
            {name.slice(0, 1)}
          </div>
        )}
        <h3 className="font-[family-name:var(--font-playfair)] text-2xl">
          {name}
        </h3>
        <p className="mt-3 text-base leading-[1.8] text-text-secondary">
          {description}
        </p>
      </article>
    </FadeIn>
  );
}
