"use client";

import { useState } from "react";
import { useConfig } from "@/components/providers/ConfigProvider";
import { usePrefs } from "@/components/providers/PrefsProvider";
import { BackgroundLayer } from "@/components/site/BackgroundLayer";
import { BackgroundMusic } from "@/components/site/BackgroundMusic";
import { TopNav } from "@/components/site/TopNav";
import { Hero } from "@/components/site/Hero";
import { ProfileSection } from "@/components/site/ProfileSection";
import { AboutSection } from "@/components/site/AboutSection";
import { NecklaceSection } from "@/components/site/NecklaceSection";
import { InternshipSection } from "@/components/site/InternshipSection";
import { CertificationSection } from "@/components/site/CertificationSection";
import { HashtagSection } from "@/components/site/HashtagSection";
import { RegistrationSection } from "@/components/site/RegistrationSection";
import { Footer } from "@/components/site/Footer";
import { SettingsPanel } from "@/components/site/SettingsPanel";
import { useScrollReveal } from "@/lib/hooks";

export default function HomePage() {
  const { config, ready } = useConfig();
  const { animations } = usePrefs();
  const [settingsOpen, setSettingsOpen] = useState(false);

  const revealEnabled = config.animation.enabled && animations;
  useScrollReveal(revealEnabled, [config, animations, ready]);

  return (
    <div className="site-readable relative min-h-screen" style={{ "--site-strong": config.typography?.strongColor ?? "#171923", "--site-muted": config.typography?.mutedColor ?? "#666B78", "--site-strong-dark": config.typography?.strongColorDark ?? "#FFFFFF", "--site-muted-dark": config.typography?.mutedColorDark ?? "#D1D5DB" } as React.CSSProperties}>
      <BackgroundLayer />
      <BackgroundMusic />

      <TopNav onOpenSettings={() => setSettingsOpen(true)} />

      <main className="relative">
        <Hero />
        <ProfileSection />
        <AboutSection />
        <NecklaceSection />
        <InternshipSection />
        <CertificationSection />
        <HashtagSection />
        <RegistrationSection />
      </main>

      <Footer onOpenSettings={() => setSettingsOpen(true)} />

      <SettingsPanel
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />
    </div>
  );
}
