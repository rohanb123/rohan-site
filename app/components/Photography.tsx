import Image from "next/image";
import { showcase } from "../content/photography";
import Section from "./Section";

/** Three frames in a row. Square corners: media keeps a 0 radius. */
export default function Photography() {
  return (
    <Section id="photography">
      <ul className="grid grid-cols-3 gap-2 sm:gap-3">
        {showcase.map((p) => (
          <li key={p.id}>
            <Image src={p.src} alt={p.alt} placeholder="blur" sizes="(min-width: 800px) 16rem, 33vw" className="block h-auto w-full" />
          </li>
        ))}
      </ul>
    </Section>
  );
}
