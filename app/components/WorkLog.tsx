import { work } from "../content/resume";
import Section from "./Section";

/** Work as a plain list, newest first: org and dates on one line, the role under it, then one line on what was built. */
export default function WorkLog() {
  return (
    <Section id="work">
      <ol className="grid gap-7">
        {work.map((job) => (
          <li key={job.org}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="font-display text-lg leading-snug">{job.org}</h3>
              <p className="text-[0.9375rem] text-fg-subtle tabular-nums">{job.dates}</p>
            </div>
            <p className="text-[0.9375rem] text-fg-subtle">
              {job.role}
              {job.team && <>, {job.team}</>}
            </p>
            <p className="mt-1.5 text-fg-muted">{job.summary}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
