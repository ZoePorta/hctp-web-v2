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
    (isColliding) => {
      setCollision("logo", isColliding);
    },
  );

  // "Ghost Placeholder" strategy:
  // The container (motion.div) is ALWAYS rendered and holds the ref.
  // This allows useCollision to track its position even when the visible Logo is gone.
  // The internal <Logo> is conditionally rendered based on collision state.
  return (
    <motion.div
      ref={logoRef}
      className="w-[80vmin] max-w-[700px] h-[80vmin] max-h-[700px] aspect-square flex items-center justify-center"
    >
      {!collisions["logo"] && <Logo variant="hero" />}
    </motion.div>
  );
}
