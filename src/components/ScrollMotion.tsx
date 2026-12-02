"use client";

import { ReactNode, useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export const BUTTERY_EASE = [0.22, 1, 0.36, 1] as const;

export const SPRING_UPLIFT = {
  type: "spring" as const,
  stiffness: 280,
  damping: 26,
  mass: 0.7,
};

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  duration?: number;
  hoverLift?: boolean;
}

/**
 * Bidirectional scroll reveal: smoothly eases opacity in and uplifts elements
 * as they enter the viewport, and eases back out when scrolled away so
 * scrolling up or down feels fluid and responsive.
 */
export function ScrollReveal({
  children,
  className,
  delay = 0,
  yOffset = 32,
  duration = 0.68,
  hoverLift = false,
}: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: "some" }}
      transition={{
        duration,
        delay,
        ease: BUTTERY_EASE,
      }}
      whileHover={
        hoverLift
          ? {
              y: -6,
              transition: SPRING_UPLIFT,
            }
          : undefined
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ScrollDriftBlockProps {
  children: ReactNode;
  className?: string;
  lift?: number;
}

/**
 * Continuous scroll-linked opacity ease-in/out and gentle Y upliftment driven
 * directly by smoothed scroll progress (GrowOrbit-style buttery scroll choreography).
 */
export function ScrollDriftBlock({
  children,
  className,
  lift = 36,
}: ScrollDriftBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 95%", "end 5%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.45,
  });

  const y = useTransform(smoothProgress, [0, 0.24, 0.76, 1], [lift, 0, 0, -lift * 0.65]);
  const opacity = useTransform(smoothProgress, [0, 0.2, 0.82, 1], [0.2, 1, 1, 0.35]);
  const scale = useTransform(smoothProgress, [0, 0.24, 0.78, 1], [0.97, 1, 1, 0.985]);

  return (
    <motion.div
      ref={ref}
      style={{ y, opacity, scale }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed top-0 right-0 left-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[#f24e1e] via-[#ff633e] to-[#32AFFF]"
    />
  );
}
