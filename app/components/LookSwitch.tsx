const looks = [
  { id: "a", label: "Ink" },
  { id: "b", label: "Blue hour" },
  { id: "c", label: "Horizon" },
];

/**
 * Experiment only: plain links that reload the page with ?look=a|b|c (read before paint in layout's script).
 * The current one is marked in CSS from html[data-look]. Remove once a look is chosen.
 */
export default function LookSwitch() {
  return (
    <nav aria-label="Design experiment" className="fixed right-3 bottom-3 z-50 flex items-center gap-1 bg-[color-mix(in_oklab,var(--bg)_85%,transparent)] px-2 py-1.5 text-xs text-fg-subtle backdrop-blur-sm">
      <span className="pr-1">Look</span>
      {looks.map((l) => (
        <a key={l.id} href={`?look=${l.id}`} className={`look-${l.id} px-1.5 py-0.5 transition-colors duration-150 hover:text-fg`}>
          {l.label}
        </a>
      ))}
    </nav>
  );
}
