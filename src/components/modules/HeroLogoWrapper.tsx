"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Logo } from "@/components/ui/Logo";
import { useUI } from "@/context/UIContext";
import { useCollision } from "@/hooks/use-collision";

export function HeroLogoWrapper() {
  const { headerRef, setCollision, collisions } = useUI();
  const logoRef = useRef<HTMLDivElement>(null);

  useCollision(
    logoRef as React.RefObject<HTMLElement>,
    headerRef,
    (isColliding, position) => {
      // If colliding OR we have scrolled past it (it's above), treat as "collided"
      // to keep the Navbar logo visible.
      const shouldShowNavLogo = isColliding || position === "above";
      setCollision("logo", shouldShowNavLogo);
    },
  );

  // "Ghost Placeholder" strategy:
  // The container (motion.div) is ALWAYS rendered and holds the ref.
  // This allows useCollision to track its position even when the visible Logo is gone.
  // The internal <Logo> is conditionally rendered based on collision state.
  return (
    <motion.div
      ref={logoRef}
      className="pointer-events-none w-[min(70vmin,calc(100dvh-var(--hero-exclusion-height)))] h-[min(70vmin,calc(100dvh-var(--hero-exclusion-height)))] aspect-square flex items-center justify-center"
    >
      {!collisions["logo"] && <Logo variant="hero" />}
    </motion.div>
  );
}
