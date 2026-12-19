import { education } from "../content/resume";
import Section from "./Section";

export default function Education() {
  return (
    <Section id="education">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="font-display text-lg leading-snug">{education.school}</h3>
        <p className="text-[0.9375rem] text-fg-subtle">GPA {education.gpa}</p>
      </div>
      <p className="text-[0.9375rem] text-fg-subtle">
        {education.degree}, {education.focus.join(" and ")}
      </p>
      <ul className="mt-3 grid gap-1 text-fg-muted">
        {education.awards.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>
    </Section>
  );
}
