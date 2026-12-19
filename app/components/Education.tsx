import { education } from "../content/resume";
import Row from "./Row";
import Section from "./Section";

export default function Education() {
  return (
    <Section id="education">
      <ol>
        <Row name="UC Irvine" role={education.degree} meta={`GPA ${education.gpa}`}>
          <p>
            {education.focus.join(" and ")}. {education.awards.join(", ")}.
          </p>
        </Row>
      </ol>
    </Section>
  );
}
