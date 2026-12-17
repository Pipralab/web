import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, IBM_Plex_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

// variable wght 200–800; optical size tightens the display cuts automatically
const grotesk = Bricolage_Grotesque({ variable: "--font-grotesk", subsets: ["latin"], axes: ["opsz"] });
const instrument = Instrument_Serif({ variable: "--font-instrument", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });
const plex = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin"], weight: ["400", "500"] });

export const metadata: Metadata = {
  title: "PipraLab — Small by nature. Intelligent by design.",
  description: "PipraLab builds intelligent software, automates business operations and engineers technology that scales. AI agents, AI automation, software engineering, SaaS, cloud and DevOps.",
  metadataBase: new URL("https://pipralab.com"),
  openGraph: { title: "PipraLab — Intelligence in Motion", description: "Build. Automate. Scale.", type: "website" },
};

export const viewport: Viewport = { themeColor: "#F2F1EB" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${grotesk.variable} ${instrument.variable} ${plex.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
