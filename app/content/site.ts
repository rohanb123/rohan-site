// Home-page copy that is not on the resume. Strings starting with "[NEEDED" are placeholders
// Rohan still has to supply; components render them visibly so they can't ship unnoticed.

export const site = {
  name: "Rohan Bharti",
  tagline: "Ex-IBM watsonx SDE Intern | CS @ UC Irvine",
  location: "San Francisco / Irvine",
  /** The first-person intro under the name, one paragraph per string. Facts only, from the resume. */
  intro: [
    "I study computer science at UC Irvine, with concentrations in AI & machine learning and embedded systems.",
    "This past summer I was a software developer intern on IBM watsonx, building an agentic ETL pipeline. I'm also a research engineer at the Xu Lab, mapping neural circuits across millions of brain cells.",
    "Open to internships, part-time or full-time, any term.",
  ],
};

/** Home-page sections, in page order. Shared by the header nav and the section labels. */
export const sections = [
  { title: "Work", id: "work" },
  { title: "Projects", id: "projects" },
  { title: "School", id: "education" },
  { title: "Photography", id: "photography" },
  { title: "Contact", id: "contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

export function isNeeded(text: string) {
  return text.startsWith("[NEEDED");
}
