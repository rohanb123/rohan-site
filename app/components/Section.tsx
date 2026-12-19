import { sections, type SectionId } from "../content/site";

/** A home-page section at the page width: a quiet label, then the content. */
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
    <Tag aria-labelledby={id} className={`mx-auto w-full max-w-page px-gutter pt-section ${className}`}>
      <h2 id={id} className="mb-4 text-[1.0625rem] font-normal text-fg-subtle">
        {s.title}
      </h2>
      {children}
    </Tag>
  );
}
