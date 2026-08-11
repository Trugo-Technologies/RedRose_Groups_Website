"use client";

import Image from "next/image";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { A11y, Navigation } from "swiper/modules";
import "swiper/css";
import { FadeIn } from "@/components/ui/fade-in";

export function GallerySlider({
  images,
  companyName,
}: {
  images: string[];
  companyName: string;
}) {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <FadeIn className="mt-14">
      <div className="mb-7 flex items-center justify-between gap-4">
        <h4 className="font-[family-name:var(--font-playfair)] text-[1.75rem] font-bold">
          Gallery
        </h4>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label={`Previous ${companyName} gallery image`}
            onClick={() => swiperRef.current?.slidePrev()}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-[#FAFAFA] text-text-primary transition duration-300 hover:border-primary/30 hover:text-primary"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            aria-label={`Next ${companyName} gallery image`}
            onClick={() => swiperRef.current?.slideNext()}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-[#FAFAFA] text-text-primary transition duration-300 hover:border-primary/30 hover:text-primary"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      <Swiper
        modules={[Navigation, A11y]}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        spaceBetween={24}
        slidesPerView={1.12}
        breakpoints={{
          640: { slidesPerView: 2.05, spaceBetween: 28 },
          1024: { slidesPerView: 3, spaceBetween: 32 },
        }}
        a11y={{ enabled: true }}
      >
        {images.map((image, index) => (
          <SwiperSlide key={`${companyName}-gallery-${index}`}>
            <div className="group relative aspect-[4/3] overflow-hidden rounded-[1.25rem] shadow-[var(--shadow-soft)]">
              <Image
                src={image}
                alt={`${companyName} gallery image ${index + 1}`}
                fill
                loading="lazy"
                className="object-cover transition duration-300 ease-out group-hover:scale-110"
                sizes="(max-width: 768px) 85vw, 33vw"
              />
              <div className="absolute inset-0 bg-black/0 transition duration-300 group-hover:bg-black/15" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </FadeIn>
  );
}
