import Image from "next/image";
import { logos } from "../content/logos";

/** A small square mark for a row: the org's logo if there is one, otherwise its first letter on a quiet tile. */
export default function Logo({ name }: { name: string }) {
  const src = logos[name];
  if (src) {
    return <Image src={src} alt="" width={32} height={32} className="size-8 shrink-0 object-contain max-sm:mt-0.5" />;
  }
  return (
    <span
      aria-hidden="true"
      className="flex size-8 shrink-0 max-sm:mt-0.5 items-center justify-center bg-[color-mix(in_oklab,var(--accent)_14%,transparent)] font-display text-sm text-fg-muted"
    >
      {name[0]}
    </span>
  );
}
