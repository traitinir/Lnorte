import { useId } from "react";
import { RadioTower } from "lucide-react";

export function WirelessVisual() {
  const uid = useId().replace(/:/g, "");
  const sky = `wireless-sky-${uid}`;
  const glow = `wireless-glow-${uid}`;
  const beam = `wireless-beam-${uid}`;

  return (
    <div className="tech-visual tech-visual--wireless">
      <span className="tech-visual__hud tech-visual__hud--top">
        <RadioTower size={13} />
        Enlace inalámbrico
      </span>
      <svg
        viewBox="0 0 660 520"
        className="tech-visual__svg"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id={sky} cx="0" cy="0" r="1" gradientTransform="translate(350 250) scale(430 340)" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0A3150" stopOpacity="0.82" />
            <stop offset="0.52" stopColor="#071B30" stopOpacity="0.42" />
            <stop offset="1" stopColor="#040B14" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={glow} cx="0" cy="0" r="1" gradientTransform="translate(285 150) scale(110)" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00D9FF" stopOpacity="0.32" />
            <stop offset="1" stopColor="#00D9FF" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={beam} x1="286" y1="130" x2="556" y2="360" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00D9FF" stopOpacity="0.52" />
            <stop offset="1" stopColor="#754BFF" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        <rect width="660" height="520" fill={`url(#${sky})`} />
        <g stroke="#A9DDEF" strokeOpacity="0.07">
          <path d="M0 150h660M0 280h660M0 410h660" />
          <path d="M130 0v520M290 0v520M450 0v520M610 0v520" />
        </g>

        <g className="wireless-stars" fill="#B7F5FF">
          {Array.from({ length: 26 }, (_, index) => (
            <circle
              key={index}
              cx={(index * 83 + 61) % 610 + 20}
              cy={(index * 43 + 29) % 250 + 28}
              r={index % 6 === 0 ? 1.2 : 0.65}
              opacity={0.15 + (index % 5) * 0.08}
            />
          ))}
        </g>

        <circle cx="285" cy="150" r="150" fill={`url(#${glow})`} />

        <g className="wireless-rings" fill="none" stroke="#00D9FF">
          <circle cx="285" cy="154" r="82" strokeOpacity="0.09" strokeDasharray="2 10" />
          <ellipse cx="285" cy="193" rx="145" ry="46" strokeOpacity="0.14" strokeDasharray="3 13" className="wireless-ring wireless-ring--one" />
          <ellipse cx="285" cy="206" rx="214" ry="68" strokeOpacity="0.08" strokeDasharray="2 16" className="wireless-ring wireless-ring--two" />
          <ellipse cx="285" cy="220" rx="284" ry="92" strokeOpacity="0.05" strokeDasharray="2 18" className="wireless-ring wireless-ring--three" />
          <path d="M285 176v142" strokeOpacity="0.1" strokeDasharray="1 8" />
        </g>

        <g className="wireless-beams" stroke={`url(#${beam})`} fill="none">
          <path d="M294 180C360 228 409 273 492 312" strokeWidth="1.2" strokeDasharray="3 12" className="wireless-beam" />
          <path d="M294 188C372 251 454 314 561 365" strokeWidth="0.8" strokeOpacity="0.6" strokeDasharray="2 15" className="wireless-beam wireless-beam--slow" />
          <path d="M275 189C209 245 157 320 126 392" strokeWidth="0.8" strokeOpacity="0.35" strokeDasharray="2 15" />
        </g>

        <path
          d="M-20 456 86 414l78 15 89-52 76 41 92-23 90 41 92-33 76 22 101-29v144H-20Z"
          fill="#071B2D"
        />
        <path d="M-20 487 72 459l93 19 89-27 98 32 91-24 86 23 101-27 70 18v47H-20Z" fill="#040E19" />
        <path d="M0 503c108-21 187-3 272 5s176 4 388-21" fill="none" stroke="#00D9FF" strokeOpacity="0.12" />

        <g className="wireless-tower" stroke="#A9BDD2" fill="none">
          <path d="M285 172v173M264 345h42" strokeOpacity="0.58" strokeWidth="1.8" />
          <path d="M272 293 285 172l13 121M270 255h30M275 219h20" strokeOpacity="0.42" strokeWidth="1" />
          <path d="M272 302 254 345M298 302l18 43" strokeOpacity="0.32" strokeWidth="1" />
          <rect x="278" y="158" width="14" height="24" rx="3" fill="#061726" strokeOpacity="0.7" />
          <path d="M282 158v-9M288 158v-9" strokeOpacity="0.55" />
          <circle cx="285" cy="145" r="3.2" fill="#00D9FF" stroke="none" />
          <circle cx="285" cy="145" r="9" fill="none" stroke="#00D9FF" strokeOpacity="0.42" />
          <path d="M285 160v13" strokeOpacity="0.3" />
        </g>

        <g className="wireless-homes" fill="none" strokeLinecap="round">
          <g transform="translate(472 348)">
            <path d="M0 44V15h40v29M-5 16 20-5l25 21" stroke="#9DEBFF" strokeOpacity="0.52" />
            <path d="M13 44V29h14v15" strokeOpacity="0.3" />
            <circle cx="31" cy="27" r="2" fill="#00D9FF" stroke="none" />
            <path d="M20 74c-3-11 4-17 1-26" stroke="#00D9FF" strokeOpacity="0.18" />
          </g>
          <g transform="translate(545 381) scale(.82)">
            <path d="M0 40V12h34v28M-5 13 17-6l22 19" stroke="#9DEBFF" strokeOpacity="0.36" />
            <path d="M10 40V25h13v15" strokeOpacity="0.22" />
            <circle cx="26" cy="24" r="1.8" fill="#00D9FF" stroke="none" />
          </g>
          <g transform="translate(119 364)">
            <path d="M0 38V12h34v26M-5 13 17-6l22 19" stroke="#B7F5FF" strokeOpacity="0.34" />
            <path d="M10 38V24h13v14" strokeOpacity="0.2" />
            <circle cx="26" cy="23" r="1.8" fill="#00D9FF" stroke="none" />
          </g>
        </g>

        <g className="wireless-node" fill="none" stroke="#754BFF">
          <circle cx="492" cy="326" r="18" strokeOpacity="0.28" />
          <circle cx="492" cy="326" r="6" strokeOpacity="0.48" />
          <circle cx="492" cy="326" r="2" fill="#754BFF" stroke="none" />
        </g>

        <g fill="#A9BDD2" fontSize="9" letterSpacing="2.5">
          <text x="405" y="482" fillOpacity="0.55">ENLACE DE RADIO</text>
          <text x="74" y="89" fillOpacity="0.36">COBERTURA RURAL</text>
        </g>
        <path d="M405 492h77" stroke="#00D9FF" strokeOpacity="0.38" />
      </svg>
    </div>
  );
}
