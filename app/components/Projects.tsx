import { projects } from "../content/resume";
import Section from "./Section";

/** Projects in the same plain list as Work, newest first, each with a short "Code" link when there is a repo. */
export default function Projects() {
  // Stable sort, so same-year projects keep their order in resume.ts
  const byYear = [...projects].sort((a, b) => Number(b.year) - Number(a.year));

  return (
    <Section id="projects">
      <ol className="grid gap-7">
        {byYear.map((p) => (
          <li key={p.id}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="font-display text-lg leading-snug">{p.name}</h3>
              <span className="text-[0.9375rem] text-fg-subtle tabular-nums">{p.year}</span>
            </div>
            <p className="mt-1 text-fg-muted">{p.summary}</p>
            <p className="mt-1.5 flex flex-wrap gap-x-5 text-[0.9375rem] text-fg-subtle">
              <span>{p.stack.join(", ")}</span>
              {p.url && (
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-link">
                  Code
                  <span className="sr-only">: {p.name} on GitHub (opens in a new tab)</span>
                </a>
              )}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
