import { contact } from "../content/resume";
import { site } from "../content/site";
import CopyEmail from "./CopyEmail";
import HeaderSky from "./HeaderSky";
import SocialIcon from "./SocialIcon";

const iconClass = "flex size-10 items-center justify-center text-fg-muted transition-colors duration-150 hover:text-fg [&_svg]:size-5";

/** Top of the page over the header band (HeaderSky): name and one line, then mail, GitHub and LinkedIn icons, then the intro. */
export default function Hero() {
  const email = contact.find((c) => c.label === "Email")!;
  const profiles = contact.filter((c) => c.icon);

  return (
    <header id="top" className="relative isolate">
      <HeaderSky />
      <div className="mx-auto w-full max-w-page px-gutter pt-[var(--header-pt)]">
        <div className="flex items-center justify-between gap-6">
          <div>
            <h1 className="font-name text-[length:var(--name-size)] leading-none font-[number:var(--name-weight)] tracking-[var(--name-tracking)]">
              {site.name}
            </h1>
            <p className="mt-2 text-[0.9375rem] text-fg-muted">{site.tagline}</p>
          </div>
          <ul aria-label="Contact" className="-mr-2 flex shrink-0 items-center gap-0.5">
            <li>
              <CopyEmail email={email.value} className={iconClass} />
            </li>
            {profiles.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${c.label} (opens in a new tab)`}
                  title={c.label}
                  className={iconClass}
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
