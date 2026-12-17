"use client";

import { useState } from "react";
import "./globals.css";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import { MotionProvider } from "@/shared";
import WorkArchive from "@/components/ui/WorkArchive";
import Dialog from "@/components/ui/Dialog";
import ThreeSidedChapter from "@/components/ui/ThreeSidedChapter";
import ServicesBento from "@/components/ui/ServicesBento";
import FilmBreakdown from "@/components/ui/FilmBreakdown";
import About from "@/components/ui/About";
import DataPipeline from "@/components/ui/DataPipeline";
import AgentsRail from "@/components/ui/AgentsRail";
import ProductSpotlight from "@/components/ui/ProductSpotlight";

export default function RootLayout({ children }) {
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Alex River Chen — Premium Portfolio</title>

        {/* Fonts: Archivo, Instrument Serif, Plus Jakarta Sans, Syne */}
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
          href="https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,800;1,800&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&display=swap"
          rel="stylesheet"
        />

        <style jsx>{`
          html {
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
          }

          h1, h2, h3, h4, h5, h6 {
            font-family: "Archivo", "Syne", "Segoe UI", system-ui, sans-serif;
          }

          .serif {
            font-family: "Instrument Serif", "Times New Roman", serif;
          }

          .italic {
            font-style: italic;
          }
        `}</style>
      </head>

      <body className="min-h-screen bg-[var(--page-bg)] text-[var(--ink)] antialiased">
        {/* Aurora Background */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <aurora />
        </div>

        {/* Progress Bar */}
        <div className="progress-bar" />

        {/* Root with motion state */}
        <html
          data-motion={children.props?.motionEnabled ? "on" : "off"}
          style={{ transition: 'none' }}
        >
          <body className="relative">
            {/* Motion Switch Provider */}
            <MotionProvider />

            {/* Header */}
            <Header setMotionEnabled={children.props?.setMotionEnabled} />

            <main className="flex-1 w-full pt-20">
              {/* Work Archive Section */}
              <WorkArchive
                setMotionEnabled={children.props?.setMotionEnabled}
                onProjectSelect={setSelectedProject}
              />

              {/* Three-Sided Chapter */}
              <ThreeSidedChapter setMotionEnabled={children.props?.setMotionEnabled} />

              {/* Services Bento */}
              <ServicesBento setMotionEnabled={children.props?.setMotionEnabled} />

              {/* Film Breakdown */}
              <FilmBreakdown setMotionEnabled={children.props?.setMotionEnabled} />

              {/* About */}
              <About setMotionEnabled={children.props?.setMotionEnabled} />

              {/* Data Pipeline */}
              <DataPipeline setMotionEnabled={children.props?.setMotionEnabled} />

              {/* Agents Rail */}
              <AgentsRail setMotionEnabled={children.props?.setMotionEnabled} />

              {/* Product Spotlight */}
              <ProductSpotlight setMotionEnabled={children.props?.setMotionEnabled} />

              {/* Dialog for project details */}
              {openDialog && selectedProject && (
                <Dialog project={selectedProject} onClose={() => setOpenDialog(false)} />
              )}

              <main className="mt-8">
                {children}
              </main>
            </main>

            {/* Footer */}
            <Footer />

            {/* Floating Actions */}
          </body>
        </html>
      </head>
    </html>
  );
}