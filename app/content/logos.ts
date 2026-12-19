// Logos for the Work and School rows, keyed by the org name in resume.ts. IBM is its 8-bar logo and ICG the mark from
// irvineconsultinggroup.com, both drawn white for the dark page;
// CareTech is its LinkedIn logo (CareTech UCI); the rest are each org's own site icon.
// Orgs without a reliable logo get a letter tile instead (Logo.tsx); add a file here to replace it.

import type { StaticImageData } from "next/image";
import sevenLeaves from "../../assets/logos/7leaves.png";
import caretech from "../../assets/logos/caretech.png";
import ibm from "../../assets/logos/ibm.png";
import icg from "../../assets/logos/icg.png";
import magic from "../../assets/logos/magic.png";
import uci from "../../assets/logos/uci.png";

export const logos: Record<string, StaticImageData> = {
  IBM: ibm,
  "Irvine Consulting Group": icg,
  "Xu Lab": uci,
  "UC Irvine": uci,
  "7 Leaves Cafe": sevenLeaves,
  CareTech: caretech,
  "Magic Software": magic,
};
