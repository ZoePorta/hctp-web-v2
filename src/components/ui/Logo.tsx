"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Transition } from "framer-motion";
import { cn } from "@/lib/utils";

const MotionLink = motion.create(Link);

interface LogoProps {
  variant?: "hero" | "nav";
  className?: string;
}

/**
 * Logo Component
 *
 * Implements the "Logo Morph" core UX:
 * - Uses `layoutId` for shared element transitions between Hero and Nav states.
 * - Uses `::before` pseudo-element with CSS Masking for performant, dynamic coloring.
 * - Applies specific padding (p-6/p-2) to compensate for the SVG's "tight crop",
 *   ensuring the logo breathes and doesn't touch container edges.
 */
export function Logo({ variant = "nav", className }: LogoProps) {
  const isHero = variant === "hero";
  const shouldReduceMotion = useReducedMotion();

  const transition: Transition = shouldReduceMotion
    ? { duration: 0 }
    : {
        type: "spring",
        stiffness: 500,
        damping: 30,
      };

  const sharedClasses = cn(
    "relative flex items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-md",
    // Layout & Dimensions
    // 80vmin ensures the logo always occupies 80% of the shortest screen side (height or width),
    // preventing it from being cut off on horizontal mobiles while maintaining presence.
    isHero
      ? "w-[80vmin] max-w-[700px] h-[80vmin] max-h-[700px] aspect-square p-6"
      : "w-12 h-12 p-2",
    // Masking Logic (::before as flex child)
    "before:content-[''] before:block before:w-full before:h-full before:bg-foreground",
    "before:mask-[url(/logo.svg)] before:mask-contain before:mask-no-repeat before:mask-center",
    className,
  );

  const content = (
    <span className="sr-only">Here Comes The Pain - Official Logo</span>
  );

  if (isHero) {
    return (
      <motion.div
        layoutId="main-logo"
        className={sharedClasses}
        transition={transition}
      >
        {content}
      </motion.div>
    );
  }

  return (
    <MotionLink
      href="/"
      layoutId="main-logo"
      className={sharedClasses}
      transition={transition}
      aria-label="Volver al inicio"
    >
      {content}
    </MotionLink>
  );
}
