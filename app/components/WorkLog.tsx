import { work } from "../content/resume";
import Row from "./Row";
import Section from "./Section";

/** Work, newest first: one line per job (logo, org, role, dates); open a line for a one-line summary. */
export default function WorkLog() {
  return (
    <Section id="work">
      <ol className="grid gap-4">
        {work.map((job) => (
          <Row key={job.org} name={job.org} team={job.showTeam ? job.team : undefined} role={job.role} meta={job.dates}>
            <p>{job.summary}</p>
          </Row>
        ))}
      </ol>
    </Section>
  );
}
