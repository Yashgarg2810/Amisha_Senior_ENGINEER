import type { Metadata, Viewport } from "next";
import { Oswald, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F7F7F7",
};

export const metadata: Metadata = {
  title: "Amisha Gupta — Senior Project Engineer | SCADA & Industrial Automation",
  description:
    "Portfolio of Amisha Gupta, Senior Project Engineer specializing in AVEVA System Platform, AVEVA Plant SCADA, Schneider Modicon M580 PLC, and mission-critical automation across 70+ Metro Rail stations and Oil & Gas infrastructure.",
  keywords: [
    "Amisha Gupta",
    "SCADA Engineer",
    "Industrial Automation",
    "AVEVA System Platform",
    "AVEVA Plant SCADA",
    "ArchestrA IDE",
    "Schneider Modicon M580 PLC",
    "Metro Rail TVS ECS",
    "Bengaluru",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans bg-canvas text-ink antialiased selection:bg-ink selection:text-surface">
        {children}
      </body>
    </html>
  );
}
