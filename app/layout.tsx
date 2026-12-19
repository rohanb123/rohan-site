import type { Metadata } from "next";
import { Archivo, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";

// Display: name, headings and section labels. Variable, so it can be pushed wide on its width axis (.font-display).
const display = Archivo({
  variable: "--font-display-face",
  subsets: ["latin"],
  axes: ["wdth"],
});

// Body: 400 for running text, 500 reserved for small UI emphasis.
const sans = Schibsted_Grotesk({
  variable: "--font-sans-face",
  weight: ["400", "500"],
  subsets: ["latin"],
});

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
      className={`${display.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col bg-bg text-fg">
        <script dangerouslySetInnerHTML={{ __html: FIRST_VIEW_SCRIPT }} />
        {children}
      </body>
    </html>
  );
}
