import { useId } from "react";

type CoverageVariant = "chitaga" | "cacota" | "babega";

type CoverageArtProps = {
  variant: CoverageVariant;
  ariaLabel: string;
};

const themes = {
  chitaga: {
    skyTop: "#061322",
    skyBottom: "#0A2942",
    haze: "#0B7CB5",
    glow: "#00D9FF",
    accent: "#54E6FF",
    ridgeBack: "#0C2A45",
    ridgeMid: "#091D32",
    ridgeFront: "#05111F",
    line: "#6BD9F5",
  },
  cacota: {
    skyTop: "#080A22",
    skyBottom: "#1C1840",
    haze: "#4B3AB3",
    glow: "#9A7CFF",
    accent: "#C1B4FF",
    ridgeBack: "#1D1C49",
    ridgeMid: "#111531",
    ridgeFront: "#070B1C",
    line: "#B3A6FF",
  },
  babega: {
    skyTop: "#041520",
    skyBottom: "#092C38",
    haze: "#047F93",
    glow: "#34F0D0",
    accent: "#8CFFEA",
    ridgeBack: "#0B3040",
    ridgeMid: "#08222E",
    ridgeFront: "#04121B",
    line: "#75F5DD",
  },
} satisfies Record<CoverageVariant, Record<string, string>>;

export function CoverageArt({ variant, ariaLabel }: CoverageArtProps) {
  const uid = useId().replace(/:/g, "");
  const theme = themes[variant];

  const skyId = `sky-${uid}`;
  const hazeId = `haze-${uid}`;
  const glowId = `glow-${uid}`;
  const riverId = `river-${uid}`;
  const fadeId = `fade-${uid}`;
  const gridId = `grid-${uid}`;

  return (
    <svg
      className={`coverage-art coverage-art--${variant}`}
      viewBox="0 0 680 430"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={ariaLabel}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={skyId} x1="340" y1="0" x2="340" y2="430" gradientUnits="userSpaceOnUse">
          <stop stopColor={theme.skyTop} />
          <stop offset="1" stopColor={theme.skyBottom} />
        </linearGradient>
        <radialGradient
          id={hazeId}
          cx="0"
          cy="0"
          r="1"
          gradientTransform="translate(505 115) rotate(130) scale(300 240)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor={theme.glow} stopOpacity="0.42" />
          <stop offset="1" stopColor={theme.glow} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={glowId} cx="0" cy="0" r="1" gradientTransform="translate(505 108) scale(96)" gradientUnits="userSpaceOnUse">
          <stop stopColor={theme.accent} stopOpacity="0.65" />
          <stop offset="1" stopColor={theme.accent} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={riverId} x1="210" y1="290" x2="500" y2="430" gradientUnits="userSpaceOnUse">
          <stop stopColor={theme.glow} stopOpacity="0.78" />
          <stop offset="1" stopColor={theme.glow} stopOpacity="0.06" />
        </linearGradient>
        <linearGradient id={fadeId} x1="340" y1="250" x2="340" y2="430" gradientUnits="userSpaceOnUse">
          <stop stopColor="#040B14" stopOpacity="0" />
          <stop offset="1" stopColor="#040B14" stopOpacity="0.9" />
        </linearGradient>
        <pattern id={gridId} width="44" height="44" patternUnits="userSpaceOnUse">
          <path d="M44 0H0V44" fill="none" stroke={theme.line} strokeOpacity="0.065" strokeWidth="1" />
        </pattern>
      </defs>

      <rect width="680" height="430" fill={`url(#${skyId})`} />
      <rect width="680" height="430" fill={`url(#${gridId})`} />
      <rect width="680" height="430" fill={`url(#${hazeId})`} />

      <g className="coverage-art__stars" fill={theme.accent}>
        {Array.from({ length: 22 }, (_, index) => {
          const x = (index * 97 + 37) % 630 + 22;
          const y = (index * 53 + 19) % 205 + 18;
          return (
            <circle
              key={index}
              cx={x}
              cy={y}
              r={index % 5 === 0 ? 1.35 : 0.75}
              opacity={0.22 + (index % 4) * 0.11}
              className="coverage-art__star"
              style={{ animationDelay: `${(index % 7) * 0.7}s` }}
            />
          );
        })}
      </g>

      <circle cx="505" cy="108" r="78" fill={`url(#${glowId})`} />
      <circle cx="505" cy="108" r="33" fill={theme.accent} fillOpacity="0.08" stroke={theme.accent} strokeOpacity="0.42" />
      <circle cx="505" cy="108" r="23" fill={theme.accent} fillOpacity="0.13" />
      <circle cx="505" cy="108" r="4" fill={theme.accent} fillOpacity="0.8" />

      <g className="coverage-art__signals" fill="none" stroke={theme.glow} strokeLinecap="round">
        <path d="M556 77a63 63 0 0 1 0 62" strokeOpacity="0.32" strokeWidth="1.2" />
        <path d="M575 60a88 88 0 0 1 0 96" strokeOpacity="0.17" strokeWidth="1" />
        <path d="M536 94a32 32 0 0 1 0 28" strokeOpacity="0.46" strokeWidth="1.3" />
      </g>

      <g className="coverage-art__contours" fill="none" stroke={theme.line} strokeOpacity="0.12">
        <path d="M-40 318C74 258 137 322 224 284s148-22 220 18 151 32 269-18" />
        <path d="M-40 339C76 279 139 343 226 305s148-22 220 18 151 32 269-18" />
        <path d="M-40 360C78 300 141 364 228 326s148-22 220 18 151 32 269-18" />
        <path d="M-20 384C96 324 159 388 246 350s148-22 220 18 151 32 269-18" />
      </g>

      {variant === "chitaga" ? (
        <>
          <path d="M-20 315 72 241l55 38 88-96 70 75 85-73 67 83 74-43 112 69 77-37v173H-20Z" fill={theme.ridgeBack} />
          <path d="M-20 355 70 303l78 20 71-49 69 62 87-36 74 52 95-41 86 50 70-28v107H-20Z" fill={theme.ridgeMid} />
          <path d="M-20 401 74 354l87 17 76-27 86 49 96-31 90 41 91-20 100 28v19H-20Z" fill={theme.ridgeFront} />
          <path
            d="M244 430c-3-34 24-50 8-80-13-24-42-30-31-61 10-27 49-37 45-75"
            fill="none"
            stroke={`url(#${riverId})`}
            strokeWidth="7"
            strokeLinecap="round"
            className="coverage-art__river"
          />
          <path
            d="M243 430c-3-34 24-50 8-80-13-24-42-30-31-61 10-27 49-37 45-75"
            fill="none"
            stroke={theme.accent}
            strokeOpacity="0.4"
            strokeWidth="1"
            className="coverage-art__river-line"
          />
          <g className="coverage-art__village" fill={theme.accent}>
            <path d="M130 345h23v21h-23z" fillOpacity="0.18" />
            <path d="m126 345 15-11 16 11" fill="none" strokeOpacity="0.6" />
            <path d="M158 353h19v17h-19z" fillOpacity="0.13" />
            <path d="m155 353 12-9 13 9" fill="none" strokeOpacity="0.45" />
            <path d="M182 340h15v21h-15z" fillOpacity="0.11" />
            <circle cx="141" cy="355" r="1.6" fillOpacity="0.9" />
            <circle cx="168" cy="361" r="1.3" fillOpacity="0.7" />
            <circle cx="190" cy="349" r="1.2" fillOpacity="0.7" />
          </g>
        </>
      ) : null}

      {variant === "cacota" ? (
        <>
          <path d="M-20 320 75 225l74 66 75-94 91 88 75-58 91 55 79-73 140 83v148H-20Z" fill={theme.ridgeBack} />
          <path d="M-20 363 82 301l74 42 81-60 72 51 92-39 87 58 85-30 107 38v79H-20Z" fill={theme.ridgeMid} />
          <path d="M-20 403 87 360l79 21 87-41 74 43 89-26 96 36 80-23 88 22v38H-20Z" fill={theme.ridgeFront} />
          <g className="coverage-art__village" stroke={theme.accent} fill="none">
            <path d="M237 378v-48h54v48" strokeOpacity="0.42" />
            <path d="m231 330 33-28 33 28" strokeOpacity="0.66" />
            <path d="M256 378v-22h16v22" strokeOpacity="0.44" />
            <path d="M252 309h24v15h-24z" fill={theme.accent} fillOpacity="0.1" strokeOpacity="0.5" />
            <path d="M264 297v12M261 303h6" strokeOpacity="0.7" />
            <path d="M211 382v-23h20v23M306 383v-29h24v29" strokeOpacity="0.24" />
            <path d="m206 359 15-11 15 11M301 354l17-13 17 13" strokeOpacity="0.36" />
            <circle cx="264" cy="327" r="12" fill={theme.glow} fillOpacity="0.08" stroke="none" />
          </g>
          <path d="M490 430c-10-34 27-42 15-72" fill="none" stroke={`url(#${riverId})`} strokeOpacity="0.5" strokeWidth="3" />
        </>
      ) : null}

      {variant === "babega" ? (
        <>
          <path d="M-20 316 67 269l78 29 93-81 77 77 79-46 96 48 86-31 124 52v113H-20Z" fill={theme.ridgeBack} />
          <path d="M-20 366 60 324l88 16 82-43 86 57 100-33 77 38 90-22 117 35v58H-20Z" fill={theme.ridgeMid} />
          <path d="M-20 405 68 374l96 20 95-31 94 31 92-21 100 22 105-24 50 15v40H-20Z" fill={theme.ridgeFront} />
          <g className="coverage-art__tower" stroke={theme.accent}>
            <path d="M510 350 538 226l28 124M520 306h36M525 279h26M529 256h19" fill="none" strokeOpacity="0.58" strokeWidth="1.4" />
            <path d="M538 226v-26" strokeOpacity="0.8" strokeWidth="1.6" />
            <circle cx="538" cy="196" r="3.5" fill={theme.accent} fillOpacity="0.8" stroke="none" />
            <circle cx="538" cy="196" r="18" fill="none" strokeOpacity="0.28" className="coverage-art__wave coverage-art__wave--one" />
            <circle cx="538" cy="196" r="34" fill="none" strokeOpacity="0.16" className="coverage-art__wave coverage-art__wave--two" />
            <circle cx="538" cy="196" r="51" fill="none" strokeOpacity="0.08" className="coverage-art__wave coverage-art__wave--three" />
          </g>
          <g fill={theme.accent} className="coverage-art__village">
            <path d="M186 364h24v18h-24z" fillOpacity="0.18" />
            <path d="m183 364 15-11 14 11" fill="none" strokeOpacity="0.58" />
            <path d="M226 376h18v14h-18z" fillOpacity="0.11" />
            <path d="m223 376 11-8 11 8" fill="none" strokeOpacity="0.38" />
            <circle cx="198" cy="373" r="1.5" fillOpacity="0.8" />
            <circle cx="235" cy="383" r="1.2" fillOpacity="0.58" />
          </g>
          <path d="M300 430c-5-37 18-58 6-91" fill="none" stroke={`url(#${riverId})`} strokeOpacity="0.5" strokeWidth="3.5" />
        </>
      ) : null}

      <rect x="0" y="280" width="680" height="150" fill={`url(#${fadeId})`} />
      <path d="M0 429.5h680" stroke={theme.line} strokeOpacity="0.18" />
    </svg>
  );
}
