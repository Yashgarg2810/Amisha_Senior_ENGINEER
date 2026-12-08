import React from "react";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { TechMarquee } from "@/components/TechMarquee";
import { SelectedWork } from "@/components/SelectedWork";
import { ScadaCliTerminal } from "@/components/ScadaCliTerminal";
import { CareerCredentials } from "@/components/CareerCredentials";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-canvas text-ink">
      <Header />
      <main>
        <HeroSection />
        <TechMarquee />
        <SelectedWork />
        <ScadaCliTerminal />
        <CareerCredentials />
      </main>
      <Footer />
    </div>
  );
}
