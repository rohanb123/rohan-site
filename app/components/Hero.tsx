import Image from "next/image";
import blueTowers from "../../assets/photography/port1-5-blue.jpg";
import { showcase } from "../content/photography";
import { contact } from "../content/resume";
import { site } from "../content/site";
import Copy from "./Copy";
import CopyEmail from "./CopyEmail";
import LocalTime from "./LocalTime";
import SocialIcon from "./SocialIcon";

/**
 * The towers photo, regraded to blue hour (scripts/bake-bluehour.py), as a sky over the page: a full-bleed band
 * whose sliver of light glows cyan-white and whose lower half melts into the night navy (.hero-shade).
 * Below it, the reading column starts: name, one line on who Rohan is, a short note and the links.
 */
export default function Hero() {
  const towers = showcase.find((p) => p.id === "port1-5")!;
  const email = contact.find((c) => c.label === "Email")!;
  const profiles = contact.filter((c) => c.icon);

  return (
    <header id="top">
      <div className="relative isolate h-[clamp(18rem,52svh,34rem)] overflow-hidden">
        <Image
          src={blueTowers}
          alt={`${towers.alt}, graded to blue hour, the lower half melting into the page`}
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          className="hero-open -z-20 object-cover object-[44%_22%]"
        />
        <div aria-hidden="true" className="hero-shade absolute inset-0 -z-10" />
      </div>

      <div className="relative mx-auto -mt-16 max-w-column px-gutter">
        <p className="font-display text-[0.8125rem] tracking-[0.08em] text-fg-muted uppercase">
          <span className="whitespace-nowrap">{site.location}</span>
          <LocalTime />
        </p>
        <h1 className="hero-settle mt-3 font-display text-[clamp(2rem,6vw,3rem)] leading-none font-light tracking-[-0.02em] uppercase">
          {site.name}
        </h1>
        <p className="mt-4 text-lg text-fg">
          {site.tagline.split(" | ").map((part, i) => (
            <span key={part}>
              {i > 0 && <span className="text-fg-subtle"> · </span>}
              <span className="whitespace-nowrap">{part}</span>
            </span>
          ))}
        </p>

        <div className="mt-6 grid gap-3 text-fg-muted">
          <p>{site.whatIBuild}</p>
          {site.currentlyBuilding && (
            <p>
              Currently building: <Copy text={site.currentlyBuilding} />
            </p>
          )}
          {site.openTo && <p>{site.openTo}</p>}
        </div>

        <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
          <CopyEmail email={email.value} />
          {profiles.map((c) => (
            <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer" className="text-link inline-flex items-center gap-2">
              <SocialIcon name={c.icon!} />
              {c.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ))}
        </p>
      </div>
    </header>
  );
}
