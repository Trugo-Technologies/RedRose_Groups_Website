"use client";

import Image from "next/image";
import { FadeIn } from "@/components/ui/fade-in";
import type { CompanyProduct } from "@/lib/companies-data";

export function ProductCard({
  product,
  delay = 0,
}: {
  product: CompanyProduct;
  delay?: number;
}) {
  return (
    <FadeIn delay={delay}>
      <article className="group h-full overflow-hidden rounded-[1.25rem] border border-border bg-[#FAFAFA] shadow-[var(--shadow-soft)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)]">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            loading="lazy"
            className="object-cover transition duration-300 ease-out group-hover:scale-110"
            sizes="(max-width: 768px) 80vw, 280px"
          />
          <div className="absolute inset-0 bg-black/0 transition duration-300 group-hover:bg-black/10" />
        </div>
        <div className="p-6">
          <h4 className="font-[family-name:var(--font-playfair)] text-2xl font-medium leading-snug">
            {product.name}
          </h4>
          <p className="mt-3 text-base leading-[1.8] text-text-secondary">
            {product.description}
          </p>
        </div>
      </article>
    </FadeIn>
  );
}
