import { sections, type SectionId } from "../content/site";

/**
 * A home-page section in the one reading column: a small wide label over a thin accent rule, then the content.
 */
export default function Section({
  id,
  as: Tag = "section",
  className = "",
  children,
}: {
  id: SectionId;
  as?: "section" | "footer";
  className?: string;
  children: React.ReactNode;
}) {
  const s = sections.find((x) => x.id === id)!;
  return (
    <Tag aria-labelledby={id} className={`mx-auto w-full max-w-column px-gutter pt-section ${className}`}>
      <h2
        id={id}
        className="mb-6 border-b border-rule pb-2 font-display text-[0.8125rem] font-normal tracking-[0.08em] text-fg-subtle uppercase"
      >
        {s.title}
      </h2>
      {children}
    </Tag>
  );
}
