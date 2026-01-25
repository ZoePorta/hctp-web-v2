"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion, type Transition } from "framer-motion";
import { cn } from "@/lib/utils";

import { HCTP_SPRINGS } from "@/styles/animations";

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
 */
export function Logo({ variant = "nav", className }: LogoProps) {
  const isHero = variant === "hero";
  const shouldReduceMotion = useReducedMotion();
  const pathname = usePathname();

  const transition: Transition = shouldReduceMotion
    ? { duration: 0 }
    : HCTP_SPRINGS.heavy;

  // 1. DIMENSIONS
  // The parent container (HeroLogoWrapper or Navbar) controls the absolute size.
  // The Logo component simply fills the available space to maintain the aspect ratio defined by the parent.
  const motionDimensions = "w-full h-full";

  // 2. VISUALS (The "Masked Box")
  const visualClasses = cn(
    "relative flex items-center justify-center rounded-md bg-transparent z-[60]",
    // Masking Logic (::before as flex child)
    "before:content-[''] before:block before:w-full before:h-full before:bg-foreground",
    "before:mask-[url(/logo.svg)] before:mask-contain before:mask-no-repeat before:mask-center",
    isHero ? className : "", // Allow external overrides only on Hero for now, or careful merge
  );

  const content = (
    <span className="sr-only">Here Comes The Pain - Official Logo</span>
  );

  // 3. THE MORPHING ELEMENT (Always a motion.div)
  const motionElement = (
    <motion.div
      layoutId="main-logo"
      className={cn(visualClasses, motionDimensions)}
      transition={transition}
      animate={{ opacity: isHero ? 0.5 : 1 }}
    >
      {content}
    </motion.div>
  );

  if (isHero) {
    return motionElement;
  }

  // 4. NAVIGATION WRAPPER (Link)
  const handleLogoClick = (e: React.MouseEvent) => {
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <Link
      href="/"
      onClick={handleLogoClick}
      className={cn(
        "block h-full w-auto aspect-square", // Container Size logic for Nav
        "outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-md",
        className, // Pass external classes to the Link in nav mode
      )}
      aria-label="Volver al inicio"
    >
      {motionElement}
    </Link>
  );
}
