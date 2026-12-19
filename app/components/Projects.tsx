import { projects } from "../content/resume";
import Row from "./Row";
import Section from "./Section";

/** Projects in the same lines as Work, newest first; open a line for what it is, the stack and the repo. */
export default function Projects() {
  // Stable sort, so same-year projects keep their order in resume.ts
  const byYear = [...projects].sort((a, b) => Number(b.year) - Number(a.year));

  return (
    <Section id="projects">
      <ol>
        {byYear.map((p) => (
          <Row key={p.id} name={p.name} role={p.summary} meta={p.year}>
            <p>{p.summary}</p>
            {p.points.length > 0 && (
              <ul className="mt-2 grid list-['–__'] gap-1.5 pl-5">
                {p.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            )}
            <p className="mt-2 flex flex-wrap gap-x-5 text-fg-subtle">
              <span>{p.stack.join(", ")}</span>
              {p.url && (
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-link">
                  Code
                  <span className="sr-only">: {p.name} on GitHub (opens in a new tab)</span>
                </a>
              )}
            </p>
          </Row>
        ))}
      </ol>
    </Section>
  );
}
