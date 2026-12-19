import Image from "next/image";
import blueTowers from "../../assets/photography/port1-5-blue.jpg";
import { showcase } from "../content/photography";
import { contact } from "../content/resume";
import { site } from "../content/site";
import CopyEmail from "./CopyEmail";
import LocalTime from "./LocalTime";
import SocialIcon from "./SocialIcon";

/**
 * Top of the page: name and one line on the left, profile icons on the right; then a short first-person intro in
 * large, bright type beside the towers photo graded to blue hour (scripts/bake-bluehour.py), captioned with
 * where Rohan is and his local time.
 */
export default function Hero() {
  const towers = showcase.find((p) => p.id === "port1-5")!;
  const email = contact.find((c) => c.label === "Email")!;
  const profiles = contact.filter((c) => c.icon);

  return (
    <header id="top" className="mx-auto w-full max-w-page px-gutter pt-[clamp(2.5rem,8vh,5rem)]">
      <div className="flex items-start justify-between gap-6">
        <div>
          <h1 className="font-display text-[clamp(2rem,5vw,2.75rem)] leading-tight font-semibold tracking-[-0.02em]">
            {site.name}
          </h1>
          <p className="mt-1 text-lg text-fg-muted">{site.tagline.replace(" | ", " · ")}</p>
        </div>
        <ul aria-label="Profiles" className="-mr-2 flex shrink-0 items-center gap-1 pt-2">
          {profiles.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${c.label} (opens in a new tab)`}
                title={c.label}
                className="flex size-10 items-center justify-center text-fg-muted transition-colors duration-150 hover:text-fg [&_svg]:size-5"
              >
                <SocialIcon name={c.icon!} />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-[clamp(2.5rem,6vh,4rem)] grid items-start gap-10 md:grid-cols-[minmax(0,1fr)_17rem] md:gap-16">
        <div className="grid gap-5 text-[clamp(1.125rem,1.8vw,1.3125rem)] leading-[1.65]">
          {site.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p>
            Reach me at <CopyEmail email={email.value} />.
          </p>
        </div>

        <figure className="hero-settle max-md:max-w-72">
          <Image
            src={blueTowers}
            alt={`${towers.alt}, graded to blue hour`}
            priority
            placeholder="blur"
            sizes="(min-width: 768px) 17rem, 18rem"
            className="block aspect-[4/5] h-auto w-full object-cover object-[44%_10%]"
          />
          <figcaption className="mt-3 font-display text-[0.8125rem] tracking-[0.08em] text-fg-subtle uppercase">
            <span className="whitespace-nowrap">{site.location}</span>
            <LocalTime />
          </figcaption>
        </figure>
      </div>
    </header>
  );
}
