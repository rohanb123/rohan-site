/**
 * The top of the page as a night sky: cobalt fading down into the page, a scatter of small stars and one ringed
 * planet, after the painted-sky reference. Static SVG drawn on the server, no motion; decorative only.
 * Stars come from a fixed seed, so every render (and the static page) is identical.
 */
const W = 1440;
const H = 260;

function stars(count: number) {
  let seed = 20261219;
  const rand = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296);
  return Array.from({ length: count }, () => {
    const y = rand() * H * 0.8;
    return {
      x: rand() * W,
      y,
      r: rand() < 0.12 ? 1.3 : 0.7,
      // Fainter toward the bottom, where the sky meets the page
      o: (0.25 + rand() * 0.6) * (1 - y / (H * 0.9)),
    };
  });
}

export default function SkyBand() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[260px] overflow-hidden">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMin slice" className="size-full">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--sky-top)" />
            <stop offset="0.55" stopColor="color-mix(in oklab, var(--sky-top) 40%, var(--bg))" />
            <stop offset="1" stopColor="var(--bg)" />
          </linearGradient>
          <radialGradient id="planet" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stopColor="var(--fg)" />
            <stop offset="1" stopColor="var(--sky-mid)" />
          </radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sky)" />
        {stars(90).map((s, i) => (
          <circle key={i} cx={s.x.toFixed(1)} cy={s.y.toFixed(1)} r={s.r} fill="var(--fg)" opacity={s.o.toFixed(2)} />
        ))}
        {/* One small ringed planet, upper right of the page column */}
        <g transform="translate(1010 62) rotate(-14)" opacity="0.8">
          <circle r="11" fill="url(#planet)" />
          <ellipse rx="21" ry="5" fill="none" stroke="var(--accent)" strokeWidth="1.2" opacity="0.7" />
          <path d="M -11 0 A 11 11 0 0 1 11 0" fill="url(#planet)" />
        </g>
      </svg>
    </div>
  );
}
