"use client";

import { useState, useEffect } from "react";
import "./globals.css";
import { MotionProvider } from "@/shared";
import Header from "@/components/ui/Header";
import Hero from "@/components/ui/Hero";
import Ticker from "@/components/ui/Ticker";
import WorkArchive from "@/components/ui/WorkArchive";
import ThreeSidedChapter from "@/components/ui/ThreeSidedChapter";
import ServicesBento from "@/components/ui/ServicesBento";
import FilmBreakdown from "@/components/ui/FilmBreakdown";
import About from "@/components/ui/About";
import DataPipeline from "@/components/ui/DataPipeline";
import AgentsRail from "@/components/ui/AgentsRail";
import ProductSpotlight from "@/components/ui/ProductSpotlight";
import Journey from "@/components/ui/Journey";
import BuildingInPublic from "@/components/ui/BuildingInPublic";
import Contact from "@/components/ui/Contact";
import Footer from "@/components/ui/Footer";
import Dialog from "@/components/ui/Dialog";

export default function RootLayout({ children }) {
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [motionEnabled, setMotionEnabled] = useState(true);

  // Initialize motion preference from localStorage and OS preference
  useEffect(() => {
    const ls = localStorage.getItem("motion-enabled");
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stored = ls ? ls === "off" : prefersReduced;
    setMotionEnabled(!stored);
    document.documentElement.setAttribute("data-motion", motionEnabled ? "on" : "off");
  }, []);

  // Sync localStorage when state changes
  useEffect(() => {
    localStorage.setItem("motion-enabled", motionEnabled ? "on" : "off");
    document.documentElement.setAttribute("data-motion", motionEnabled ? "on" : "off");
  }, [motionEnabled]);

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Alex River Chen — Portfolio</title>
        <meta name="description" content="Data engineer, web designer, studio founder. Building systems, designing experiences, shipping products." />

        {/* Fonts */}
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wdth,weight@62,800&family=Instrument+Serif:ital@1&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />

        {/* Favicon */}
        <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='48' fill='%23ff7a59'/%3E%3Ctext x='50' y='62' text-anchor='middle' font-size='50' font-weight='bold' fill='white'%3EA%3C/text%3E%3C/svg%3E" />

        {/* No-script fallback */}
        <noscript>
          <style>{`
            .reveal { opacity: 1 !important; transform: none !important; }
            .tagline-reveal .word { opacity: 1 !important; }
            [data-motion="off"] * { animation: none !important; transition: none !important; }
          `}</style>
          <div style="padding: 2rem; max-width: 800px; margin: 0 auto; font-family: system-ui;">
            <h1 style="font-size: 2rem; margin-bottom: 1rem;">Alex River Chen</h1>
            <p style="font-size: 1.125rem; color: #666; margin-bottom: 2rem;">
              Data engineer. Web designer. Studio founder.
              Building systems, designing experiences, shipping products.
            </p>
            <a href="mailto:alex@riverchen.dev" style="color: #ff7a59; font-weight: 600;">alex@riverchen.dev</a>
          </div>
        </noscript>
      </head>

      <body className="min-h-screen bg-[var(--page-bg)] text-[var(--ink)] antialiased">
        {/* Aurora Background */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-20 left-10 w-[600px] h-[600px] bg-[var(--coral)]/10 rounded-full blur-[200px]" style={{ animation: "float 20s ease-in-out infinite" }} />
          <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-[var(--lilac)]/10 rounded-full blur-[200px]" style={{ animation: "float 25s ease-in-out infinite reverse" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[var(--peach)]/5 rounded-full blur-[150px]" style={{ animation: "float 30s ease-in-out infinite" }} />
        </div>

        {/* Reading Progress Bar */}
        <div className="fixed top-0 left-0 h-[3px] z-50" style={{ background: "linear-gradient(90deg, var(--coral), var(--peach), var(--lilac))", width: "0%", transition: "width 0.1s linear" }} id="progress-bar" />

        {/* Motion Provider */}
        <MotionProvider />

        {/* Header */}
        <Header setMotionEnabled={motionEnabled} onMotionToggle={setMotionEnabled} />

        <main className="flex-1 w-full pt-20">
          {/* Hero */}
          <Hero setMotionEnabled={motionEnabled} />

          {/* Ticker */}
          <Ticker setMotionEnabled={motionEnabled} />

          {/* Work Archive */}
          <WorkArchive
            setMotionEnabled={motionEnabled}
            onProjectSelect={setSelectedProject}
          />

          {/* Three-Sided Chapter */}
          <ThreeSidedChapter setMotionEnabled={motionEnabled} />

          {/* Services Bento */}
          <ServicesBento setMotionEnabled={motionEnabled} />

          {/* Film Breakdown */}
          <FilmBreakdown setMotionEnabled={motionEnabled} />

          {/* About */}
          <About setMotionEnabled={motionEnabled} />

          {/* Data Pipeline */}
          <DataPipeline setMotionEnabled={motionEnabled} />

          {/* Agents Rail */}
          <AgentsRail setMotionEnabled={motionEnabled} />

          {/* Product Spotlight */}
          <ProductSpotlight setMotionEnabled={motionEnabled} />

          {/* Journey */}
          <Journey setMotionEnabled={motionEnabled} />

          {/* Building in Public */}
          <BuildingInPublic setMotionEnabled={motionEnabled} />

          {/* Contact */}
          <Contact setMotionEnabled={motionEnabled} />

          {/* Dialog */}
          {openDialog && selectedProject && (
            <Dialog project={selectedProject} onClose={() => setOpenDialog(false)} />
          )}
        </main>

        {/* Footer */}
        <Footer />
      </body>
    </html>
  );
}