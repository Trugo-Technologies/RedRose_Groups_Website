import { cn } from "@/lib/utils";

type RrLogoProps = {
  variant?: "light" | "dark";
  /** full = emblem + wordmark; nav = emblem + short name; mark = emblem only */
  layout?: "full" | "nav" | "mark";
  className?: string;
};

/**
 * Crisp vector recreation of the Red Rose Group logo.
 * light = white wordmark · dark = charcoal wordmark
 */
export function RrLogo({
  variant = "light",
  layout = "full",
  className,
}: RrLogoProps) {
  const wordmark = variant === "light" ? "#FFFFFF" : "#1D1D1D";
  const muted = variant === "light" ? "rgba(255,255,255,0.75)" : "#6B7280";
  const reg = variant === "light" ? "#FFFFFF" : "#A51E22";
  const metalId = `rrMetal-${variant}-${layout}`;

  const viewBox =
    layout === "mark"
      ? "0 0 160 160"
      : layout === "nav"
        ? "0 0 380 160"
        : "0 0 640 160";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      fill="none"
      overflow="visible"
      className={cn("h-auto w-auto overflow-visible", className)}
      role="img"
      aria-label="Red Rose Group of Companies, Hyderabad"
    >
      <defs>
        <linearGradient
          id={metalId}
          x1="80"
          y1="54"
          x2="80"
          y2="100"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.35" stopColor="#EDEDED" />
          <stop offset="0.65" stopColor="#B8B8B8" />
          <stop offset="1" stopColor="#F5F5F5" />
        </linearGradient>
      </defs>

      {/* Emblem scaled slightly so the full circle + crest stay visible */}
      <g transform="translate(80 80) scale(0.9) translate(-80 -80)">
        <circle cx="80" cy="80" r="70" fill="#A51E22" />

        <g fill="#FFFFFF">
          <path d="M80 28c1.2 0 2.2.8 2.5 2l3.6 12.4 7.2-6.2c1.5-1.3 3.7-.2 3.5 1.8l-1.4 13.2 9.4-3.2c1.8-.6 3.4 1.2 2.6 2.8l-6.4 11.2c-.4.8-1.3 1.2-2.2 1H61.2c-.9 0-1.8-.4-2.2-1L52.6 52c-.8-1.6.8-3.4 2.6-2.8l9.4 3.2-1.4-13.2c-.2-2 2-3.1 3.5-1.8l7.2 6.2L77.5 30c.3-1.2 1.3-2 2.5-2z" />
          <path d="M44 50c2.8-1.2 5.6.4 7.2 2.8 1.2 1.8 1.6 4 1.2 6.2-.3 1.4-1.8 2.2-3.1 1.8-3.2-.8-6.2-3.2-7.4-6.4-.6-1.6.4-3.4 2.1-4.4z" />
          <path d="M116 50c-2.8-1.2-5.6.4-7.2 2.8-1.2 1.8-1.6 4-1.2 6.2.3 1.4 1.8 2.2 3.1 1.8 3.2-.8 6.2-3.2 7.4-6.4.6-1.6-.4-3.4-2.1-4.4z" />
        </g>

        <text
          x="80"
          y="98"
          textAnchor="middle"
          fill={`url(#${metalId})`}
          fontFamily="var(--font-playfair), Georgia, 'Times New Roman', serif"
          fontSize="46"
          fontWeight="700"
          letterSpacing="-2"
        >
          RR
        </text>

        <text
          x="80"
          y="118"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="var(--font-inter), Arial, Helvetica, sans-serif"
          fontSize="11.5"
          fontWeight="700"
          letterSpacing="3.2"
        >
          GROUP
        </text>

        <path
          d="M36 128c15 9.5 32 14 44 14s29-4.5 44-14"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />

        {layout !== "mark" ? (
          <text
            x="138"
            y="28"
            fill={reg}
            fontFamily="Arial, Helvetica, sans-serif"
            fontSize="12"
            fontWeight="700"
          >
            ®
          </text>
        ) : null}
      </g>

      {layout === "nav" ? (
        <>
          <text
            x="168"
            y="74"
            fill={wordmark}
            fontFamily="var(--font-playfair), Georgia, 'Times New Roman', serif"
            fontSize="26"
            fontWeight="700"
          >
            Red Rose Group
          </text>
          <text
            x="168"
            y="100"
            fill={muted}
            fontFamily="var(--font-inter), Arial, Helvetica, sans-serif"
            fontSize="10.5"
            fontWeight="600"
            letterSpacing="3.2"
          >
            OF COMPANIES
          </text>
        </>
      ) : null}

      {layout === "full" ? (
        <>
          <text
            x="182"
            y="78"
            fill={wordmark}
            fontFamily="var(--font-playfair), Georgia, 'Times New Roman', serif"
            fontSize="25"
            fontWeight="700"
            letterSpacing="0.8"
          >
            RED ROSE GROUP OF COMPANIES
          </text>
          <text
            x="330"
            y="108"
            textAnchor="middle"
            fill={muted}
            fontFamily="var(--font-inter), Arial, Helvetica, sans-serif"
            fontSize="13"
            fontWeight="700"
            letterSpacing="6"
          >
            HYDERABAD
          </text>
        </>
      ) : null}
    </svg>
  );
}
