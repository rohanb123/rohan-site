import { projects } from "../content/resume";
import Section from "./Section";
import SocialIcon from "./SocialIcon";

/**
 * Projects as a two-column grid of short entries, unlike the Work lines: name, the full one-line summary,
 * the stack and a small square "Code" link. Newest first; no dates shown.
 */
export default function Projects() {
  // Stable sort, so same-year projects keep their order in resume.ts
  const byYear = [...projects].sort((a, b) => Number(b.year) - Number(a.year));

  return (
    <Section id="projects">
      <ul className="-mx-3 grid gap-1 sm:grid-cols-2">
        {byYear.map((p) => (
          <li key={p.id} className="px-3 py-3">
            <h3 className="text-[0.9375rem] font-medium">{p.name}</h3>
            <p className="mt-1 text-sm leading-normal text-fg-muted">{p.summary}</p>
            <p className="mt-1 text-[0.8125rem] text-fg-subtle">{p.stack.join(" · ")}</p>
            {p.url && (
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 inline-flex items-center gap-1.5 bg-[color-mix(in_oklab,var(--fg)_6%,transparent)] px-2 py-1 text-xs text-fg-muted transition-colors duration-150 hover:bg-[color-mix(in_oklab,var(--fg)_11%,transparent)] hover:text-fg [&_svg]:size-3"
              >
                <SocialIcon name="github" />
                Code
                <span className="sr-only">: {p.name} on GitHub (opens in a new tab)</span>
              </a>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
