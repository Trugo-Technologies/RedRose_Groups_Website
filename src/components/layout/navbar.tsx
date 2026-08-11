"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { RrLogo } from "@/components/brand/rr-logo";
import { Button } from "@/components/ui/button";
import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";

/** Routes that open on a light background — navbar must use solid/dark styles from the start */
const LIGHT_TOP_ROUTES = ["/about", "/news", "/contact"];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const lightTop = LIGHT_TOP_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );
  const solid = scrolled || open || lightTop;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        solid
          ? "border-b border-border/80 bg-white/90 shadow-[0_10px_40px_rgba(30,30,30,0.06)] backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <div className="container-site">
        <nav
          className="container-content flex h-[4.5rem] items-center justify-between md:h-[5rem]"
          aria-label="Primary"
        >
          <Link
            href="/"
            className="group flex shrink-0 items-center overflow-visible py-1"
            aria-label="Red Rose Group of Companies home"
          >
            <RrLogo
              variant={solid ? "dark" : "light"}
              layout="nav"
              className="hidden h-14 w-auto sm:block lg:h-16"
            />
            <RrLogo
              variant={solid ? "dark" : "light"}
              layout="mark"
              className="h-12 w-12 sm:hidden"
            />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks
              .filter((link) => link.label !== "Contact Us")
              .map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "group relative px-3 py-2 text-sm font-medium transition-colors",
                      solid
                        ? "text-text-secondary hover:text-primary"
                        : "text-white/80 hover:text-white"
                    )}
                  >
                    {link.label}
                    <span
                      className={cn(
                        "absolute inset-x-3 -bottom-0.5 h-px origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100",
                        solid ? "bg-primary" : "bg-secondary"
                      )}
                    />
                  </Link>
                </li>
              ))}
          </ul>

          <div className="flex items-center gap-2 md:gap-3">
            <Button
              asChild
              size="sm"
              className="hidden md:inline-flex"
              variant={solid ? "primary" : "outline"}
            >
              <Link href="/contact">Contact Us</Link>
            </Button>

            <button
              type="button"
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-2xl lg:hidden",
                solid
                  ? "bg-background text-text-primary"
                  : "bg-white/10 text-white"
              )}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((prev) => !prev)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
            className="border-t border-border bg-white lg:hidden"
          >
            <div className="container-site py-6">
              <ul className="space-y-1">
                {navLinks
                  .filter((link) => link.label !== "Contact Us")
                  .map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className="block rounded-2xl px-4 py-3 text-base font-medium text-text-primary hover:bg-background"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
              </ul>
              <div className="mt-4 px-1">
                <Button asChild className="w-full">
                  <Link href="/contact" onClick={() => setOpen(false)}>
                    Contact Us
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
