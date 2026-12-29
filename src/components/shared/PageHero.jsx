import { motion, useScroll, useTransform } from "framer-motion";
import { fadeUp, staggerContainer } from "@/hooks/useMotionVariants";
import { useRef } from "react";

export default function PageHero({ eyebrow, title, subtitle, actions, bgImage }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Parallax effect for the background image
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  return (
    <section 
      ref={containerRef}
      className="page-hero min-h-[50vh] flex items-center relative overflow-hidden pt-[68px]"
    >
      {/* Background Image with Parallax */}
      {bgImage && (
        <motion.div style={{ y }} className="absolute inset-0 z-0">
          <img 
            src={bgImage} 
            className="w-full h-full object-cover opacity-20"
            alt="Hero Background"
          />
        </motion.div>
      )}

      {/* Theme Grid Pattern Overlay */}
      <div className="absolute inset-0 grid-pattern pointer-events-none opacity-40" />

      {/* Decorative Rings (Updated for Subtle Integration) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-white/[0.03]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-white/[0.05]" />
      </div>

      <motion.div
        className="relative z-10 max-w-[1300px] mx-auto px-7 py-24 text-center"
        variants={staggerContainer(0.12)}
        initial="hidden"
        animate="show"
      >
        {eyebrow && (
          <motion.div variants={fadeUp} className="flex justify-center mb-6">
            <span className="badge badge-white border border-white/20 px-4 py-1.5 uppercase tracking-[2px]">
              {eyebrow}
            </span>
          </motion.div>
        )}

        <motion.h1
          variants={fadeUp}
          className="text-[clamp(32px,6vw,64px)] font-display font-bold text-white max-w-[850px] mx-auto mb-6 leading-[1.1]"
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            variants={fadeUp}
            className="text-white/70 text-lg md:text-xl max-w-[620px] mx-auto leading-relaxed font-body"
          >
            {subtitle}
          </motion.p>
        )}

        {actions && (
          <motion.div variants={fadeUp} className="flex gap-4 justify-center flex-wrap mt-10">
            {actions}
          </motion.div>
        )}
      </motion.div>

      {/* Bottom Wave Transition to match Home Page */}
      <div className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none">
        <svg viewBox="0 0 1440 48" className="w-full h-auto fill-surface">
          <path d="M0 48L1440 48L1440 0C1200 48 960 -12 720 18C480 48 240 -12 0 18L0 48Z" />
        </svg>
      </div>
    </section>
  );
}