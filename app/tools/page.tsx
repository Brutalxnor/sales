// Final app/page.tsx
"use client";

import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import Header from "@/components/toolsuite/Header";
import HeroSection from "@/components/toolsuite/HeroSection";
import TargetedVideoSection from "@/components/toolsuite/TargetedVideoSection";
import ProblemSection from "@/components/toolsuite/ProblemSection";
import ValuePropositionSection from "@/components/toolsuite/ValuePropositionSection";
import HowItWorksSection from "@/components/toolsuite/HowItWorksSection";
import ToolsSection from "@/components/toolsuite/ToolsSection";
import TestimonialsSection from "@/components/toolsuite/TestimonialsSection";
import DiscordTestimonialsSection from "@/components/toolsuite/DiscordTestimonialsSection";
import ComparisonSection from "@/components/toolsuite/ComparisonSection";
import OfferSection from "@/components/toolsuite/OfferSection";
import FaqSection from "@/components/toolsuite/FaqSection";
import FinalCta from "@/components/toolsuite/FinalCta";
import FooterSection from "@/components/toolsuite/FooterSection";
import FloatingCta from "@/components/toolsuite/FloatingCta";

export default function Home() {
  const { language } = useLanguage();

  return (
    <main dir={language ? "ar" : "en"} className="font-sans">
      <Header />
      <HeroSection />
      <TargetedVideoSection />
      <ProblemSection />
      <ValuePropositionSection />
      <HowItWorksSection />
      <ToolsSection />
      <TestimonialsSection />
      <DiscordTestimonialsSection />
      <ComparisonSection />
      <OfferSection />
      <FinalCta />
      <FaqSection />
      <FooterSection />
      {/* <FloatingCta /> */}
    </main>
  );
}
