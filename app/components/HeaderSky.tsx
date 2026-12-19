import Image from "next/image";
import blueTowers from "../../assets/photography/port1-5-blue.jpg";

/**
 * The band behind the header: Rohan's towers photo graded to blue hour (scripts/bake-bluehour.py), dimmed and
 * fading into the page so the name reads over it. Static and decorative.
 */
export default function HeaderSky() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[var(--sky-h)] overflow-hidden">
      <Image src={blueTowers} alt="" fill loading="eager" fetchPriority="high" sizes="100vw" className="object-cover object-[44%_28%] opacity-55" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_10%,color-mix(in_oklab,var(--bg)_70%,transparent)_55%,var(--bg))]" />
    </div>
  );
}
