"use client";

import { useEffect, useRef, useState } from "react";
import CountUp from "react-countup";
import { useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CounterProps {
  value: number;
  suffix?: string;
  label?: string;
  className?: string;
  valueClassName?: string;
  labelClassName?: string;
  separator?: string;
}

export function Counter({
  value,
  suffix = "",
  label,
  className,
  valueClassName,
  labelClassName,
  separator = ",",
}: CounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (inView) setStarted(true);
  }, [inView]);

  return (
    <div ref={ref} className={cn("text-center", className)}>
      <p
        className={cn(
          "font-[family-name:var(--font-playfair)] text-4xl md:text-5xl text-primary",
          valueClassName
        )}
      >
        {started ? (
          <CountUp
            end={value}
            duration={reduceMotion ? 0 : 2.2}
            suffix={suffix}
            separator={separator}
          />
        ) : (
          `0${suffix}`
        )}
      </p>
      {label ? (
        <p
          className={cn(
            "mt-2 text-sm font-medium tracking-wide text-text-secondary uppercase",
            labelClassName
          )}
        >
          {label}
        </p>
      ) : null}
    </div>
  );
}
