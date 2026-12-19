import { education } from "../content/resume";
import Row from "./Row";
import Section from "./Section";

export default function Education() {
  return (
    <Section id="education">
      <ol>
        <Row name="UC Irvine" role={education.degree} meta={`GPA ${education.gpa}`}>
          <p className="text-fg-subtle">{education.focus.join(" and ")}</p>
          <ul className="mt-2 grid list-['–__'] gap-1.5 pl-5">
            {education.awards.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </Row>
      </ol>
    </Section>
  );
}
