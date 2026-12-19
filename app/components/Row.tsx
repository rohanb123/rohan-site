import Logo from "./Logo";

/**
 * One scannable line: logo, name, role, a dotted leader, then the dates. With details, the line is a native
 * <details> toggle (no JS) and its chevron turns when open; the details sit under the role column.
 * On phones the line stacks beside the logo: name, then role and dates.
 */
export default function Row({
  name,
  role,
  meta,
  children,
}: {
  name: string;
  role: React.ReactNode;
  meta: React.ReactNode;
  children?: React.ReactNode;
}) {
  const line = (
    <div className="flex items-start gap-4 py-2 sm:items-center">
      <Logo name={name} />
      <div className="grid min-w-0 flex-1 gap-x-6 sm:grid-cols-[12rem_minmax(0,1fr)_auto] sm:items-baseline">
        <h3 className="text-fg">{name}</h3>
        <div className="flex min-w-0 items-baseline gap-4">
          <span className="min-w-0 text-fg-muted sm:truncate sm:text-fg">{role}</span>
          <span aria-hidden="true" className="hidden min-w-8 flex-1 translate-y-[-0.3em] border-b border-dotted border-fg-subtle/60 sm:block" />
        </div>
        <span className="flex items-baseline gap-3 whitespace-nowrap text-fg-subtle">
          {meta}
          <svg
            viewBox="0 0 16 16"
            aria-hidden="true"
            className={`size-3.5 self-center fill-none stroke-current stroke-[1.5] transition-transform duration-150 group-open:rotate-90 ${children ? "" : "invisible"}`}
          >
            <path d="M6 3.5 10.5 8 6 12.5" />
          </svg>
        </span>
      </div>
    </div>
  );

  if (!children) return <li>{line}</li>;
  return (
    <li>
      <details className="group">
        <summary className="cursor-pointer list-none transition-colors duration-150 hover:[&_h3]:text-link [&::-webkit-details-marker]:hidden">
          {line}
        </summary>
        <div className="pt-1 pb-4 pl-12 text-[0.9375rem] text-fg-muted sm:pl-[calc(3rem+12rem+1.5rem)]">{children}</div>
      </details>
    </li>
  );
}
