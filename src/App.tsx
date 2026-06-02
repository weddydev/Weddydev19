import { AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Scene1Moon } from "@/components/intro/Scene1Moon";
import { Scene2Gate } from "@/components/intro/Scene2Gate";
import { Scene3Scratch } from "@/components/intro/Scene3Scratch";
import { Scene4Scroll } from "@/components/intro/Scene4Scroll";
import { Hero } from "@/components/sections/Hero";
import { LoveStory } from "@/components/sections/LoveStory";
import { Events } from "@/components/sections/Events";
import { Countdown } from "@/components/sections/Countdown";
import { Venue } from "@/components/sections/Venue";
import { Family } from "@/components/sections/Family";
import { Gallery } from "@/components/sections/Gallery";
import { WallOfDuas } from "@/components/sections/WallOfDuas";
import { RSVP } from "@/components/sections/RSVP";
import { VirtualRose } from "@/components/sections/VirtualRose";
import { Finale } from "@/components/sections/Finale";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

type Phase = "moon" | "gate" | "scratch" | "scroll" | "site";

function App() {
  const [phase, setPhase] = useState<Phase>("moon");
  useSmoothScroll(phase === "site");

  return (
    <main className="relative min-h-screen bg-obsidian text-foreground">
      <AnimatePresence mode="wait">
        {phase === "moon" && <Scene1Moon key="m" onNext={() => setPhase("gate")} />}
        {phase === "gate" && <Scene2Gate key="g" onNext={() => setPhase("scratch")} />}
        {phase === "scratch" && <Scene3Scratch key="s" onNext={() => setPhase("scroll")} />}
        {phase === "scroll" && <Scene4Scroll key="sc" onNext={() => setPhase("site")} />}
      </AnimatePresence>

      {phase === "site" && (
        <>
          <Hero />
          <LoveStory />
          <Events />
          <Countdown />
          <Venue />
          <Family />
          <Gallery />
          <WallOfDuas />
          <RSVP />
          <VirtualRose />
          <Finale />
          <footer className="py-12 text-center text-silver/40 text-xs tracking-[0.4em] uppercase">
            Noor-E-Jannah · Made with love · بسم الله
          </footer>
        </>
      )}
    </main>
  );
}

export default App;
