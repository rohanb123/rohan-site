// Home-page copy that is not on the resume. Strings starting with "[NEEDED" are placeholders
// Rohan still has to supply; components render them visibly so they can't ship unnoticed.

export const site = {
  name: "Rohan Bharti",
  tagline: "Computer Science @ UC Irvine",
  /** The intro under the name, one paragraph per string. Just what Rohan wants to work on. */
  intro: ["Interested in working on next-gen tech."],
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
