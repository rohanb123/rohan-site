import type { Metadata } from "next";
import { Geist, Instrument_Serif, Manrope } from "next/font/google";
import LookSwitch from "./components/LookSwitch";
import "./globals.css";

// Experiment: three looks, each with its own type (globals.css picks with html[data-look]).
//  a, Ink: Geist throughout.  b, Blue hour: Instrument Serif for the name, Geist for text.  c, Horizon: Manrope.
const geist = Geist({ variable: "--ff-geist", subsets: ["latin"] });
const serif = Instrument_Serif({ variable: "--ff-serif", weight: "400", subsets: ["latin"] });
const manrope = Manrope({ variable: "--ff-manrope", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Rohan Bharti",
  description:
    "Rohan Bharti: software engineer and CS student at UC Irvine. Previously a software developer intern on IBM watsonx; research engineer at the Xu Lab mapping neural circuits.",
};

/**
 * First view: a load or refresh always starts at the top, and a refresh drops any #hash left by an in-page link;
 * a shared #link still opens on its section. Smooth scrolling turns on at the first interaction, so the
 * browser's own load-time jumps are never animated.
 * Experiment: ?look=a|b|c picks the design look (html[data-look]); a is the default.
 * Runs before first paint so nothing flashes. Without JS, everything is simply visible in look a.
 */
const FIRST_VIEW_SCRIPT = `(function(){var d=document.documentElement,h=history;var lk=new URLSearchParams(location.search).get("look");d.dataset.look=/^[abc]$/.test(lk)?lk:"a";h.scrollRestoration="manual";var n=performance.getEntriesByType("navigation")[0];if(n&&n.type==="reload"&&location.hash)h.replaceState(h.state,"",location.pathname+location.search);var ev=["wheel","touchmove","keydown","pointerdown","scroll"];function r(){d.dataset.smooth="";ev.forEach(function(e){removeEventListener(e,r,true)})}ev.forEach(function(e){addEventListener(e,r,{capture:true,passive:true})})})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // FIRST_VIEW_SCRIPT sets data-look before paint and data-smooth on the first interaction
      suppressHydrationWarning
      className={`${geist.variable} ${serif.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col bg-bg text-fg">
        <script dangerouslySetInnerHTML={{ __html: FIRST_VIEW_SCRIPT }} />
        {children}
        <LookSwitch />
      </body>
    </html>
  );
}
