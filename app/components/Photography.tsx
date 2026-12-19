import Image from "next/image";
import { showcase } from "../content/photography";
import Section from "./Section";

/** The two frames not used in the hero, side by side in the column. Square corners: media keeps a 0 radius. */
export default function Photography() {
  const frames = showcase.filter((p) => p.id !== "port1-5");
  return (
    <Section id="photography">
      <ul className="grid grid-cols-2 gap-3 md:max-w-[40rem]">
        {frames.map((p) => (
          <li key={p.id}>
            <Image src={p.src} alt={p.alt} placeholder="blur" sizes="(min-width: 768px) 20rem, 50vw" className="block h-auto w-full" />
          </li>
        ))}
      </ul>
    </Section>
  );
}
