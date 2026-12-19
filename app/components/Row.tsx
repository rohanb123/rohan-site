import Logo from "./Logo";

/**
 * One scannable line at 15px: logo, name (and team), role, a dotted leader, then the dates. With details, the line is a
 * native <details> toggle (no JS) and its chevron turns when open; the details sit under the role column.
 * On phones the line stacks beside the logo: name and dates, then the role.
 */
export default function Row({
  name,
  team,
  role,
  meta,
  children,
}: {
  name: string;
  /** Optional team or group, shown quietly after the name */
  team?: string;
  role: React.ReactNode;
  meta: React.ReactNode;
  children?: React.ReactNode;
}) {
  const line = (
    <div className="flex min-h-10 items-center gap-3.5 text-[0.9375rem]">
      <Logo name={name} />
      <div className="grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-0.5 sm:grid-cols-[13rem_minmax(0,1fr)_auto] sm:items-baseline sm:gap-x-4">
        <h3 className="font-medium text-fg">
          {name}
          {team && <span className="ml-1.5 text-[0.8125rem] font-normal text-fg-subtle">{team}</span>}
        </h3>
        <div className="col-span-2 row-start-2 flex min-w-0 items-baseline gap-3 sm:col-span-1 sm:row-start-auto">
          <span className="min-w-0 text-fg-muted sm:text-fg">{role}</span>
          <span aria-hidden="true" className="hidden min-w-4 flex-1 translate-y-[-0.3em] border-b-2 border-dotted border-fg-subtle/35 sm:block" />
        </div>
        <span className="col-start-2 row-start-1 flex items-baseline gap-2.5 whitespace-nowrap text-fg-subtle tabular-nums max-sm:text-xs sm:col-start-auto sm:row-start-auto">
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
        <div className="pt-2 pb-1 pl-[3.125rem] text-sm leading-[1.7] text-fg-muted sm:pl-[calc(3.125rem+13rem+1rem)]">{children}</div>
      </details>
    </li>
  );
}
