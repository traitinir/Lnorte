import { useId } from "react";
import { Cable, Zap } from "lucide-react";

export function FiberOpticVisual() {
  const uid = useId().replace(/:/g, "");
  const gradA = `fiber-a-${uid}`;
  const gradB = `fiber-b-${uid}`;
  const gradC = `fiber-c-${uid}`;
  const glow = `fiber-glow-${uid}`;

  return (
    <div className="tech-visual tech-visual--fiber">
      <span className="tech-visual__hud tech-visual__hud--top">
        <Cable size={13} />
        Transmisión mediante luz
      </span>
      <span className="tech-visual__hud tech-visual__hud--bottom">
        <Zap size={13} />
        Alta capacidad
      </span>

      <svg
        viewBox="0 0 660 520"
        className="tech-visual__svg"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={gradA} x1="40" y1="400" x2="620" y2="100" gradientUnits="userSpaceOnUse">
            <stop stopColor="#087BFF" stopOpacity="0.05" />
            <stop offset="0.34" stopColor="#087BFF" />
            <stop offset="0.72" stopColor="#00D9FF" />
            <stop offset="1" stopColor="#754BFF" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id={gradB} x1="48" y1="300" x2="610" y2="300" gradientUnits="userSpaceOnUse">
            <stop stopColor="#754BFF" stopOpacity="0.06" />
            <stop offset="0.42" stopColor="#754BFF" />
            <stop offset="0.78" stopColor="#00D9FF" />
            <stop offset="1" stopColor="#00D9FF" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id={gradC} x1="96" y1="470" x2="620" y2="350" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00D9FF" stopOpacity="0.04" />
            <stop offset="0.48" stopColor="#087BFF" />
            <stop offset="1" stopColor="#754BFF" stopOpacity="0.22" />
          </linearGradient>
          <filter id={glow} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g className="fiber-panel-grid" stroke="#8DD8FF" strokeOpacity="0.07">
          <path d="M0 104h660M0 208h660M0 312h660M0 416h660" />
          <path d="M110 0v520M220 0v520M330 0v520M440 0v520M550 0v520" />
        </g>

        <g className="fiber-cable fiber-cable--back" fill="none" strokeLinecap="round">
          <path d="M30 365C180 340 254 158 620 119" stroke={`url(#${gradA})`} strokeWidth="14" strokeOpacity="0.08" />
          <path d="M30 365C180 340 254 158 620 119" stroke={`url(#${gradA})`} strokeWidth="1.2" />
          <path d="M30 365C180 340 254 158 620 119" stroke="#D9FBFF" strokeOpacity="0.13" strokeWidth="0.6" />
          <path d="M58 278C210 294 336 240 624 244" stroke={`url(#${gradB})`} strokeWidth="18" strokeOpacity="0.06" />
          <path d="M58 278C210 294 336 240 624 244" stroke={`url(#${gradB})`} strokeWidth="1.4" />
          <path d="M96 453C265 442 386 381 628 345" stroke={`url(#${gradC})`} strokeWidth="12" strokeOpacity="0.06" />
          <path d="M96 453C265 442 386 381 628 345" stroke={`url(#${gradC})`} strokeWidth="1" />
          <path d="M132 175C270 171 295 220 420 260s124 28 209 17" stroke="#00D9FF" strokeOpacity="0.1" strokeWidth="0.7" />
          <path d="M0 505C180 470 298 487 660 429" stroke="#754BFF" strokeOpacity="0.11" strokeWidth="0.8" />
        </g>

        <g className="fiber-stream" fill="none" stroke="#DFFBFF" strokeLinecap="round">
          <path
            d="M30 365C180 340 254 158 620 119"
            strokeWidth="1"
            strokeDasharray="3 22"
            className="fiber-stream__line"
          />
          <path
            d="M58 278C210 294 336 240 624 244"
            strokeWidth="1"
            strokeDasharray="3 26"
            className="fiber-stream__line fiber-stream__line--slow"
          />
          <path
            d="M96 453C265 442 386 381 628 345"
            strokeWidth="1"
            strokeDasharray="2 18"
            className="fiber-stream__line fiber-stream__line--fast"
          />
        </g>

        <g className="fiber-packets">
          <circle r="3.4" fill="#FFFFFF" filter={`url(#${glow})`}>
            <animateMotion dur="7.5s" repeatCount="indefinite" path="M30 365C180 340 254 158 620 119" />
          </circle>
          <circle r="2.4" fill="#00D9FF">
            <animateMotion dur="10s" begin="-4s" repeatCount="indefinite" path="M58 278C210 294 336 240 624 244" />
          </circle>
          <circle r="2.8" fill="#D5F9FF" filter={`url(#${glow})`}>
            <animateMotion dur="8.5s" begin="-2s" repeatCount="indefinite" path="M96 453C265 442 386 381 628 345" />
          </circle>
        </g>

        <g className="fiber-ports" transform="translate(20 258)">
          {[0, 1, 2, 3, 4].map((index) => (
            <g key={index} transform={`translate(0 ${index * 42})`}>
              <rect width="28" height="24" rx="7" fill="#061726" stroke="#00D9FF" strokeOpacity={0.2 + index * 0.08} />
              <circle cx="14" cy="12" r="3.2" fill={index % 2 === 0 ? "#00D9FF" : "#754BFF"} fillOpacity="0.75" />
              <path d="M28 12h24" stroke="#00D9FF" strokeOpacity="0.22" strokeWidth="1" />
            </g>
          ))}
        </g>

        <g className="fiber-endpoint" transform="translate(568 88)">
          <circle r="28" fill="#00D9FF" fillOpacity="0.05" />
          <circle r="15" fill="#061726" stroke="#00D9FF" strokeOpacity="0.5" />
          <circle r="4" fill="#D9FBFF" />
          <path d="M15 0h20" stroke="#00D9FF" strokeOpacity="0.36" />
          <text x="42" y="4" fill="#A9BDD2" fontSize="9" letterSpacing="2.4">
            NODO
          </text>
        </g>

        <g className="fiber-caption" fill="#A9BDD2">
          <text x="52" y="83" fillOpacity="0.55" fontSize="9" letterSpacing="2.6">
            HAZ DE LUZ / FIBRA ÓPTICA
          </text>
          <path d="M52 96h74" stroke="#00D9FF" strokeOpacity="0.4" />
        </g>
      </svg>
    </div>
  );
}
