import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp } from "@/hooks/useMotionVariants";

/**
 * Reveal — animates children into view on scroll.
 * @param {object} variants  - Framer Motion variants (defaults to fadeUp)
 * @param {number} delay     - seconds delay before animating
 * @param {string} className - extra Tailwind classes
 */
export default function Reveal({ children, variants = fadeUp, delay = 0, className = "", style = {} }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      style={{ transitionDelay: `${delay}s`, ...style }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
