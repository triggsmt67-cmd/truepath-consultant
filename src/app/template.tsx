"use client";

import { motion, MotionConfig, useReducedMotion } from "framer-motion";
import { useEffect } from "react";

export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!window.location.hash) window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: .9 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduce ? 0 : .24 }}
        className="w-full flex-1 flex flex-col relative"
      >
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: [0, 1, 1], opacity: [1, 1, 0] }}
          transition={{ duration: reduce ? 0 : .45, ease: [.16, 1, .3, 1] }}
          className="fixed top-0 left-0 right-0 h-[2px] bg-primary z-50 origin-left pointer-events-none"
        />
        {children}
      </motion.div>
    </MotionConfig>
  );
}
