import { work } from "../content/resume";
import Row from "./Row";
import Section from "./Section";

/** Work, newest first: one line per job (org, role, dates); open a line for the details. */
export default function WorkLog() {
  return (
    <Section id="work">
      <ol>
        {work.map((job) => (
          <Row key={job.org} name={job.org} role={job.role} meta={job.dates}>
            <p className="text-fg-subtle">
              {job.team && <>{job.team}, </>}
              {job.location}
            </p>
            {job.points.length > 0 ? (
              <ul className="mt-2 grid list-['–__'] gap-1.5 pl-5">
                {job.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-2">{job.summary}</p>
            )}
          </Row>
        ))}
      </ol>
    </Section>
  );
}
