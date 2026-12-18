import "./globals.css";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import { MotionProvider } from "@/shared";

export default function RootLayout({ children }) {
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

        {/* No Material Symbols — using Lucide React only */}
        {/* <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap" /> */}

        <style>
          /* Prevent FOUC — set fonts immediately */
          html {
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
          }

          /* Graceful font-size-adjust fallback */
          h1,
          h2,
          h3,
          h4,
          h5,
          h6 {
            font-family: "Archivo", "Syne", "Segoe UI", system-ui, sans-serif;
          }

          .serif {
            font-family: "Instrument Serif", "Times New Roman", serif;
          }

          .italic {
            font-style: italic;
          }
        </style>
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
              {children}
            </main>

            {/* Footer */}
            <Footer />

            {/* Floating Actions */}
            {/* <FloatingActions /> */}
          </body>
        </html>
      );
}