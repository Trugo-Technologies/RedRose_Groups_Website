import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  YouTubeIcon,
} from "@/components/icons/social";
import { RrLogo } from "@/components/brand/rr-logo";
import { groupPortfolioCategories } from "@/lib/companies-data";
import { navLinks } from "@/lib/data";

const socials = [
  { icon: LinkedInIcon, label: "LinkedIn", href: "#" },
  { icon: FacebookIcon, label: "Facebook", href: "#" },
  { icon: InstagramIcon, label: "Instagram", href: "#" },
  { icon: YouTubeIcon, label: "YouTube", href: "#" },
];

const quickLinks = navLinks.filter((link) => link.label !== "Contact Us");

const companyLinks = groupPortfolioCategories.map((category) => ({
  label: category,
  href: `/companies#${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
}));

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#12080a] text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,162,39,0.14),transparent_42%),radial-gradient(ellipse_at_bottom_left,rgba(142,28,36,0.4),transparent_55%)]"
      />
      <p
        aria-hidden
        className="pointer-events-none absolute -right-8 bottom-8 select-none font-[family-name:var(--font-playfair)] text-[clamp(5rem,18vw,12rem)] leading-none font-bold tracking-tight text-white/[0.03]"
      >
        RR
      </p>

      <div className="container-site relative">
        <div className="container-content py-12 md:py-14">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <Link href="/" className="inline-block" aria-label="Red Rose Group home">
                <RrLogo
                  variant="light"
                  layout="full"
                  className="h-14 w-auto max-w-[min(100%,380px)] sm:h-16 sm:max-w-[440px]"
                />
              </Link>

              <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-white/60">
                Established in 1980 in Hyderabad — a diversified business group
                spanning consumer brands, real estate, hospitality, healthcare,
                lighting, and community development.
              </p>

              <div className="mt-8 flex gap-2.5">
                {socials.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/70 transition duration-300 hover:-translate-y-0.5 hover:border-secondary/40 hover:text-secondary"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2">
              <h3 className="font-sans text-xs font-semibold tracking-[0.2em] text-secondary uppercase">
                Quick Links
              </h3>
              <ul className="mt-5 space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[0.95rem] text-white/65 transition duration-300 hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="font-sans text-xs font-semibold tracking-[0.2em] text-secondary uppercase">
                Our Companies
              </h3>
              <ul className="mt-5 space-y-3">
                {companyLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[0.95rem] text-white/65 transition duration-300 hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="font-sans text-xs font-semibold tracking-[0.2em] text-secondary uppercase">
                Corporate Office
              </h3>
              <ul className="mt-5 space-y-4 text-[0.95rem] text-white/65">
                <li className="flex gap-3">
                  <MapPin
                    className="mt-1 h-4 w-4 shrink-0 text-secondary"
                    strokeWidth={1.75}
                  />
                  <span>
                    Plot No.21, Type-A, Film Nagar,
                    <br />
                    Jubilee Hills, Hyderabad – 500033
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone
                    className="h-4 w-4 shrink-0 text-secondary"
                    strokeWidth={1.75}
                  />
                  <a
                    href="tel:+914029554000"
                    className="transition hover:text-white"
                  >
                    +91 40295 54000
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail
                    className="h-4 w-4 shrink-0 text-secondary"
                    strokeWidth={1.75}
                  />
                  <a
                    href="mailto:response@rrmasala.com"
                    className="transition hover:text-white"
                  >
                    response@rrmasala.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-4 border-t border-white/10 pt-7 text-sm text-white/40 md:flex-row md:items-center md:justify-between">
            <p>
              © {new Date().getFullYear()} Red Rose Group Of Companies. All
              rights reserved.
            </p>
            <div className="flex flex-wrap gap-6">
              <Link href="#" className="transition hover:text-white/80">
                Privacy Policy
              </Link>
              <Link href="#" className="transition hover:text-white/80">
                Terms of Use
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
