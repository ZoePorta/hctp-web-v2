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
 * implemented using `::before` pseudo-element for a cleaner DOM.
 * logic: The `MotionLink` serves as the container and accessibility anchor.
 * The `::before` element applies the logo mask, allowing dynamic coloring (bg-foreground).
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

  return (
    <MotionLink
      href="/"
      layoutId="main-logo"
      className={cn(
        "relative flex items-center justify-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        // Dimensions applied to the link itself
        isHero ? "w-64 h-64" : "w-12 h-12",
        // Pseudo-element for Mask
        "before:content-[''] before:absolute before:inset-0 before:bg-foreground",
        "before:mask-[url(/logo.svg)] before:mask-contain before:mask-no-repeat before:mask-center",
        className,
      )}
      transition={transition}
      aria-label="Here Comes The Pain - Home"
    />
  );
}
