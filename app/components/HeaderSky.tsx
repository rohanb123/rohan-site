import Image from "next/image";
import blueTowers from "../../assets/photography/port1-5-blue.jpg";

/**
 * The band behind the header, one per look (experiment; the look switcher picks one with html[data-look], CSS
 * shows only that one). All static and decorative.
 *  a, Ink: a faint cobalt wash from the top edge.
 *  b, Blue hour: Rohan's towers photo graded to blue hour (scripts/bake-bluehour.py), fading into the page.
 *  c, Horizon: after the painted-sky reference: cobalt overhead, a cyan horizon, two ridges melting into the page.
 */
export default function HeaderSky() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[var(--sky-h)] overflow-hidden">
      <div className="sky-a absolute inset-0" />

      <div className="sky-b absolute inset-0">
        <Image src={blueTowers} alt="" fill sizes="100vw" className="object-cover object-[44%_28%] opacity-55" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_10%,color-mix(in_oklab,var(--bg)_70%,transparent)_55%,var(--bg))]" />
      </div>

      <svg viewBox="0 0 1440 240" preserveAspectRatio="xMidYMax slice" className="sky-c absolute inset-0 size-full">
        <defs>
          <linearGradient id="horizon-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0a1733" />
            <stop offset="0.5" stopColor="#173d74" />
            <stop offset="0.66" stopColor="#3b86b8" />
            <stop offset="0.8" stopColor="#173a68" />
            <stop offset="1" stopColor="var(--bg)" />
          </linearGradient>
          <linearGradient id="ridge-back" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1b3f6e" stopOpacity="0.7" />
            <stop offset="0.5" stopColor="#10264a" />
          </linearGradient>
          <linearGradient id="ridge-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#11223f" stopOpacity="0.85" />
            <stop offset="0.7" stopColor="var(--bg)" />
          </linearGradient>
        </defs>
        <rect width="1440" height="240" fill="url(#horizon-sky)" />
        <path d="M0 172 Q120 146 240 160 T480 152 T720 164 T960 142 T1200 158 T1440 148 V240 H0 Z" fill="url(#ridge-back)" />
        <path d="M0 204 Q160 184 320 196 T640 190 T960 202 T1280 186 T1440 196 V240 H0 Z" fill="url(#ridge-front)" />
      </svg>
    </div>
  );
}
