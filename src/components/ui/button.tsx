"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "btn-ripple relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold transition-all duration-300 ease-out disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-white shadow-[0_10px_24px_rgba(142,28,36,0.22)] hover:bg-primary-dark hover:-translate-y-0.5 hover:shadow-[0_16px_32px_rgba(142,28,36,0.28)]",
        secondary:
          "bg-secondary text-text-primary shadow-[0_10px_24px_rgba(201,162,39,0.22)] hover:brightness-105 hover:-translate-y-0.5",
        outline:
          "border border-white/45 bg-transparent text-white hover:bg-white/12 hover:-translate-y-0.5",
        "outline-dark":
          "border border-primary bg-transparent text-primary hover:bg-primary hover:text-white hover:-translate-y-0.5",
        ghost:
          "bg-transparent text-primary hover:bg-primary/5",
        soft:
          "border border-border bg-surface text-text-primary shadow-[var(--shadow-soft)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]",
      },
      size: {
        default: "min-h-12 px-9 py-4 text-[0.95rem]",
        sm: "min-h-10 px-5 py-2.5 text-sm",
        lg: "min-h-14 px-10 py-4 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({
  className,
  variant,
  size,
  asChild = false,
  onClick,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    const target = event.currentTarget;
    const rect = target.getBoundingClientRect();
    target.style.setProperty("--x", `${event.clientX - rect.left}px`);
    target.style.setProperty("--y", `${event.clientY - rect.top}px`);
    onClick?.(event);
  };

  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      onClick={asChild ? onClick : handleClick}
      {...props}
    />
  );
}
