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

  // Only render if NOT colliding (it moves to Navbar when colliding)
  if (collisions["logo"]) {
    return (
      <div className="w-[80vmin] max-w-[700px] h-[80vmin] max-h-[700px] aspect-square" />
    ); // Placeholder to maintain layout
  }

  return (
    <motion.div ref={logoRef}>
      <Logo variant="hero" />
    </motion.div>
  );
}
