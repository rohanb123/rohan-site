import { contact } from "../content/resume";
import { site } from "../content/site";
import SocialIcon from "./SocialIcon";

/** Top of the page: name and one line on the left, profile icons on the right, then a short intro. */
export default function Hero() {
  const profiles = contact.filter((c) => c.icon);

  return (
    <header id="top" className="mx-auto w-full max-w-page px-gutter pt-[clamp(2rem,6vh,3.5rem)]">
      <div className="flex items-start justify-between gap-6">
        <div>
          <h1 className="font-display text-[clamp(1.75rem,4vw,2.25rem)] leading-tight font-semibold tracking-[-0.02em]">
            {site.name}
          </h1>
          <p className="text-fg-muted">{site.tagline}</p>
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

      <div className="mt-6 grid max-w-[44rem] gap-3">
        {site.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </header>
  );
}
