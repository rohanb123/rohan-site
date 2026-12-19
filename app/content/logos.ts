// Logos for the Work and School rows, keyed by the org name in resume.ts. Taken from each org's own site icon.
// Orgs without a reliable logo get a letter tile instead (Logo.tsx); add a file here to replace it.

import type { StaticImageData } from "next/image";
import sevenLeaves from "../../assets/logos/7leaves.png";
import ibm from "../../assets/logos/ibm.png";
import magic from "../../assets/logos/magic.png";
import uci from "../../assets/logos/uci.png";

export const logos: Record<string, StaticImageData> = {
  IBM: ibm,
  "Xu Lab": uci,
  "UC Irvine": uci,
  "7 Leaves Cafe": sevenLeaves,
  "Magic Software": magic,
};
