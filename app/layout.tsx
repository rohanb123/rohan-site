import type { Metadata } from "next";
import { Hanken_Grotesk, Instrument_Serif } from "next/font/google";
import "./globals.css";

// Instrument Serif for the name only; Hanken Grotesk for everything else (400 text, 500 names and emphasis).
const serif = Instrument_Serif({ variable: "--ff-serif", weight: "400", subsets: ["latin"] });
const sans = Hanken_Grotesk({ variable: "--ff-sans", weight: ["400", "500"], subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Rohan Bharti",
  description:
    "Rohan Bharti: software engineer and CS student at UC Irvine. Previously a software developer intern on IBM watsonx; research engineer at the Xu Lab mapping neural circuits.",
};

/**
 * First view: a load or refresh always starts at the top, and a refresh drops any #hash left by an in-page link;
 * a shared #link still opens on its section. Smooth scrolling turns on at the first interaction, so the
 * browser's own load-time jumps are never animated.
 * Runs before first paint so nothing flashes. Without JS, everything is simply visible.
 */
const FIRST_VIEW_SCRIPT = `(function(){var d=document.documentElement,h=history;h.scrollRestoration="manual";var n=performance.getEntriesByType("navigation")[0];if(n&&n.type==="reload"&&location.hash)h.replaceState(h.state,"",location.pathname+location.search);var ev=["wheel","touchmove","keydown","pointerdown","scroll"];function r(){d.dataset.smooth="";ev.forEach(function(e){removeEventListener(e,r,true)})}ev.forEach(function(e){addEventListener(e,r,{capture:true,passive:true})})})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // FIRST_VIEW_SCRIPT sets data-smooth on the first interaction
      suppressHydrationWarning
      className={`${serif.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col bg-bg text-fg">
        <script dangerouslySetInnerHTML={{ __html: FIRST_VIEW_SCRIPT }} />
        {children}
      </body>
    </html>
  );
}
