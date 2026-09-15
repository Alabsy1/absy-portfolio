"use client";

/**
 * ClientHome.tsx
 *
 * Manages the global `isLoaderDone` state and provides a Framer Motion
 * LayoutGroup so the layoutId="absy-logo-icon" transition works seamlessly
 * between LogoLoader and HeroSection.
 */

import { useState, useEffect } from "react";
import { LayoutGroup } from "framer-motion";
import LogoLoader from "@/components/LogoLoader";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import PortfolioSection from "@/components/PortfolioSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function ClientHome() {
  const [isLoaderDone, setIsLoaderDone] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const hasPlayed = sessionStorage.getItem("absy-intro-played");
    if (hasPlayed === "true") {
      setIsLoaderDone(true);
    }
    setIsInitialized(true);
  }, []);

  const handleLoaderComplete = () => {
    sessionStorage.setItem("absy-intro-played", "true");
    setIsLoaderDone(true);
  };

  if (!isInitialized) return <div className="fixed inset-0 bg-[#080808]" />;

  return (
    <LayoutGroup>
      {!isLoaderDone && (
        <LogoLoader onComplete={handleLoaderComplete} />
      )}

      {/* HeroSection handles the logo settlement and keeping it in view */}
      <HeroSection isLoaderDone={isLoaderDone} />
      
      <AboutSection />
      <ServicesSection />
      <PortfolioSection />
      <ProjectsSection />
      <ContactSection />
      <Footer />
    </LayoutGroup>
  );
}
