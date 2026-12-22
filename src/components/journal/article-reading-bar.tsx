"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ArticleReadingBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[80] h-[3px] origin-left bg-gradient-to-r from-peacock via-brass to-terracotta pointer-events-none"
      style={{ scaleX }}
    />
  );
}
