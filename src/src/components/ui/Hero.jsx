"use client";

import { useInView } from "react-intersection-observer";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function Hero({ setMotionEnabled }) {
  const { inView } = useInView({ threshold: 0.2 });

  // Name word-by-word reveal
  const nameWords = ["Alex", "River", "Chen"];

  const heroItemVariants = {
    hidden: { opacity: 0 },
    visible: (delay, variant) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay,
        duration: 0.75,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[var(--page-bg)] [&>*:first-child]:offset-0 [&>*:nth-child(2)]:offset-[40px] [&>*:nth-child(3)]:offset-[80px]"
    >
      {/* Aurora Background */}
      <div className="absolute inset-0 pointer-events-none">
        <aurora className="w-full h-full" />
      </div>

      {/* PORTFOLIO Wordmark - rises in on by one */}
      <div className="text-center">
        <h1 className="text-8xl font-extrabold tracking-tight text-[var(--ink)] sm:text-10xl lg:text-12xl">
          PORTFOLIO
        </h1>
        <motion.span
          className="inline-block"
          initial={{ y: "100%" }}
          animate={inView ? "0%" : "100%"}
          transition={{ type: "spring", stiffness: 300, damping: 32 }}
        >
          {nameWords.map((word, i) => (
            <motion.span key={word} className="mr-2">
              {word}{" "}
            </motion.span>
          ))}
        </motion.span>
      </div>

      {/* Portrait - drifts and scales slightly on scroll */}
      <div className="absolute -bottom-64 -right-6 flex items-center gap-4">
        <Image
          src="/public/images/founder.jpg"
          alt="Portrait"
          width={300}
          height={400}
          className={`rounded-3xl object-cover filter brightness-100 transition-all duration-700 ${
            inView ? "hover:scale-[1.02] transition-transform" : ""
          }`}
          style={{ transition: "transform 0.3s ease" }}
        />
        <div>
          <p className="text-sm text-[var(--muted)] uppercase tracking-wider">
            Hello, I'm
          </p>
          <p className="text-4xl font-bold text-[var(--coral)]">Alex River Chen</p>
        </div>
      </div>

      {/* Portrait drifts on scroll */}
      <motion.div
        whileInView={{ y: -10, scale: 1.02 }}
        whileHover={{ scale: 1.03 }}
        whileExit={{ y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 32 }}
        className="absolute -bottom-64 -right-6 w-64 h-80 rounded-3xl object-cover pointer-events-none"
      >
        <Image
          src="/public/images/founder.jpg"
          alt="Portrait"
          width={300}
          height={400}
        />
      </motion.div>

      {/* Bottom Bar */}
      <div className="absolute inset-x-0 bottom-0 left-0 right-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-t from-[var(--coral)] via-[var(--peach)] to-transparent opacity-30" />
      </div>

      {/* Manifesto Line */}
      <p className="absolute bottom-14 left-1/2 -translate-x-1/2 text-[var(--muted)] text-sm uppercase tracking-wider">
        Every scroll. A different feeling.
      </p>

      {/* Magnetic "See my work" Button */}
      <motion.button
        whileHover={{ scale: 1.05, x: 4 }}
        whileTap={{ scale: 0.95 }}
        className="relative inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[var(--coral)] text-[var(--coral)] text-sm font-medium transition-all duration-200 hover:bg-[var(--peach)] hover:text-[var(--page-bg)]"
        onClick={() => setMotionEnabled(!setMotionEnabled)}
        aria-label="View work"
      >
        <span className="relative z-10">See my work</span>
        <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" />
      </motion.button>
    </section>
  );
}