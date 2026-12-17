"use client";

import { createContext, useContext, useState, useEffect } from "react";

// Motion Context — shared across all animated components
const MotionContext = createContext({
  motionEnabled: true,
  setMotionEnabled: (v) => {},
});

export const useMotion = () => useContext(MotionContext);

export const MotionProvider = ({ children }) => {
  const [motionEnabled, setMotionEnabled] = useState(true);

  // Listen to localStorage and OS reduced-motion preference
  useEffect(() => {
    const checkMotion = () => {
      const ls = localStorage.getItem("motion-enabled");
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      // If localStorage is set, honor it; otherwise use OS preference
      const enabled = ls === "off" ? false : !prefersReduced;
      setMotionEnabled(enabled);
    };

    checkMotion();

    const handleStorage = (e) => {
      setMotionEnabled(e.newValue === "on" ? true : false);
    };
    const handleReducedMotion = (e) => {
      // Only override if localStorage wasn't explicitly set
      const ls = localStorage.getItem("motion-enabled");
      if (!ls) {
        setMotionEnabled(!e.matches);
      }
    };

    window.addEventListener("storage", handleStorage);
    window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", handleReducedMotion);

    return () => {
      window.removeEventListener("storage", handleStorage);
      window.matchMedia("(prefers-reduced-motion: reduce)").removeEventListener("change", handleReducedMotion);
    };
  }, []);

  return (
    <MotionContext.Provider value={{ motionEnabled, setMotionEnabled }}>
      {children}
    </MotionContext.Provider>
  );
};

export default MotionProvider;