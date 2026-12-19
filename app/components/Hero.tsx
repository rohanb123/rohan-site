import { contact } from "../content/resume";
import { site } from "../content/site";
import SkyBand from "./SkyBand";
import SocialIcon from "./SocialIcon";

/** Top of the page under a strip of night sky (SkyBand): name and one line, profile icons right, then the intro. */
export default function Hero() {
  const profiles = contact.filter((c) => c.icon);

  return (
    <header id="top" className="relative isolate">
      <SkyBand />
      <div className="mx-auto w-full max-w-page px-gutter pt-[8.5rem]">
        <div className="flex items-center justify-between gap-6">
          <div>
            <h1 className="text-[1.625rem] leading-none font-semibold tracking-[-0.02em]">{site.name}</h1>
            <p className="mt-2 text-[0.9375rem] text-fg-muted">{site.tagline}</p>
          </div>
          <ul aria-label="Profiles" className="-mr-2 flex shrink-0 items-center gap-1">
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

        <div className="mt-7 grid gap-3 leading-[1.65]">
          {site.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </header>
  );
}
