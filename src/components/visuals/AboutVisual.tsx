import { useId } from "react";
import { MapPin } from "lucide-react";

export function AboutVisual() {
  const uid = useId().replace(/:/g, "");
  const sky = `about-sky-${uid}`;
  const haze = `about-haze-${uid}`;
  const river = `about-river-${uid}`;
  const fade = `about-fade-${uid}`;

  return (
    <figure className="about-visual">
      <div className="about-visual__frame">
        <svg
          viewBox="0 0 620 720"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id={sky} x1="310" y1="0" x2="310" y2="720" gradientUnits="userSpaceOnUse">
              <stop stopColor="#06101E" />
              <stop offset="0.55" stopColor="#0A2036" />
              <stop offset="1" stopColor="#040B14" />
            </linearGradient>
            <radialGradient id={haze} cx="0" cy="0" r="1" gradientTransform="translate(408 182) rotate(120) scale(390 310)" gradientUnits="userSpaceOnUse">
              <stop stopColor="#087BFF" stopOpacity="0.38" />
              <stop offset="0.6" stopColor="#754BFF" stopOpacity="0.12" />
              <stop offset="1" stopColor="#754BFF" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={river} x1="270" y1="430" x2="330" y2="720" gradientUnits="userSpaceOnUse">
              <stop stopColor="#00D9FF" stopOpacity="0.72" />
              <stop offset="1" stopColor="#087BFF" stopOpacity="0.08" />
            </linearGradient>
            <linearGradient id={fade} x1="310" y1="440" x2="310" y2="720" gradientUnits="userSpaceOnUse">
              <stop stopColor="#040B14" stopOpacity="0" />
              <stop offset="1" stopColor="#040B14" stopOpacity="0.86" />
            </linearGradient>
          </defs>

          <rect width="620" height="720" fill={`url(#${sky})`} />
          <rect width="620" height="720" fill={`url(#${haze})`} />

          <g stroke="#8ADFFF" strokeOpacity="0.06">
            <path d="M0 120h620M0 280h620M0 440h620M0 600h620M155 0v720M310 0v720M465 0v720" />
          </g>

          <g fill="#9CF4FF">
            {Array.from({ length: 28 }, (_, index) => (
              <circle
                key={index}
                cx={(index * 97 + 43) % 580 + 20}
                cy={(index * 59 + 31) % 290 + 24}
                r={index % 7 === 0 ? 1.2 : 0.55}
                opacity={0.13 + (index % 5) * 0.07}
              />
            ))}
          </g>

          <circle cx="414" cy="164" r="47" fill="#00D9FF" fillOpacity="0.045" />
          <circle cx="414" cy="164" r="32" fill="#00D9FF" fillOpacity="0.06" stroke="#6DEBFF" strokeOpacity="0.3" />
          <circle cx="414" cy="164" r="4" fill="#A8F7FF" fillOpacity="0.8" />

          <g className="about-visual__network" fill="none" stroke="#00D9FF">
            <path d="M414 164 492 223 432 302 348 277 296 198 414 164Z" strokeOpacity="0.16" strokeDasharray="2 7" />
            <path d="M414 164 348 277 492 223M296 198 432 302" strokeOpacity="0.1" />
            <circle cx="492" cy="223" r="3" fill="#00D9FF" stroke="none" />
            <circle cx="432" cy="302" r="2.4" fill="#754BFF" stroke="none" />
            <circle cx="348" cy="277" r="2.4" fill="#00D9FF" stroke="none" />
            <circle cx="296" cy="198" r="2" fill="#00D9FF" stroke="none" />
            <circle cx="492" cy="223" r="12" strokeOpacity="0.14" />
          </g>

          <g fill="none" stroke="#9ACFE0" strokeOpacity="0.09">
            <path d="M-30 378c104-61 170 6 252-32 90-42 153-12 195 18 75 53 145 5 233-34" />
            <path d="M-30 402c104-61 170 6 252-32 90-42 153-12 195 18 75 53 145 5 233-34" />
            <path d="M-30 426c104-61 170 6 252-32 90-42 153-12 195 18 75 53 145 5 233-34" />
            <path d="M-30 450c104-61 170 6 252-32 90-42 153-12 195 18 75 53 145 5 233-34" />
          </g>

          <path d="M-30 470 88 338l84 74 107-131 83 122 83-73 96 108 89-81v363H-30Z" fill="#0A243B" />
          <path d="M-30 540 85 453l93 38 104-74 88 94 95-49 80 62 82-31v227H-30Z" fill="#07182A" />
          <path d="M-30 600 92 547l101 20 94-41 107 57 101-28 92 34 56-19v150H-30Z" fill="#040E1A" />

          <path d="M297 456c-15 40 15 61 1 97-14 37-41 56-30 101 9 36 44 49 39 96" fill="none" stroke={`url(#${river})`} strokeWidth="9" strokeLinecap="round" />
          <path d="M297 456c-15 40 15 61 1 97-14 37-41 56-30 101 9 36 44 49 39 96" fill="none" stroke="#BAF8FF" strokeOpacity="0.28" strokeWidth="1" />

          <g fill="none" stroke="#B9F4FF">
            <path d="M181 562v-32h35v32M176 532l22-18 23 18" strokeOpacity="0.42" />
            <path d="M189 562v-15h13v15" strokeOpacity="0.22" />
            <path d="M221 579v-20h23v20M218 560l15-11 15 11" strokeOpacity="0.24" />
            <circle cx="199" cy="544" r="1.7" fill="#00D9FF" stroke="none" />
          </g>

          <g className="about-visual__signal" fill="none" stroke="#00D9FF" strokeOpacity="0.26">
            <path d="M443 538c28-14 49-40 58-71" strokeWidth="1.2" />
            <path d="M449 562c39-20 69-56 81-99" strokeOpacity="0.16" />
            <path d="M457 584c53-27 92-74 108-131" strokeOpacity="0.09" />
            <circle cx="443" cy="538" r="3" fill="#00D9FF" stroke="none" />
          </g>

          <rect y="430" width="620" height="290" fill={`url(#${fade})`} />
        </svg>

        <span className="about-visual__index">TERRITORIO / 01</span>
        <span className="about-visual__coordinates">
          <MapPin size={13} />
          Chitagá · N. de Santander
        </span>

        <div className="about-visual__plate">
          <span>CONECTANDO</span>
          <strong>COMUNIDADES</strong>
          <span>CON FUTURO</span>
        </div>

        <div className="about-visual__signal">
          <span className="status-dot" />
          <span>Conectando la región</span>
          <span className="about-visual__bars" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </div>
      </div>
      <figcaption>
        Ilustración editorial de nuestra región. No representa un mapa de cobertura.
      </figcaption>
    </figure>
  );
}
