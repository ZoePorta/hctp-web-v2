"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "hero" | "nav";
  className?: string;
}

export function Logo({ variant = "nav", className }: LogoProps) {
  const isHero = variant === "hero";

  return (
    <motion.div
      layoutId="main-logo"
      className={cn("relative flex items-center justify-center", className)}
      transition={{
        type: "spring",
        stiffness: 500,
        damping: 30,
      }}
    >
      <div
        className={cn(
          "relative transition-all duration-300",
          isHero ? "w-64 h-64" : "w-12 h-12",
        )}
      >
        <Image
          src="/logo_optimized.svg"
          alt="Here Comes The Pain Logo"
          fill
          className="object-contain" // Ensures aspect ratio is maintained
          priority // Prioritize loading for LCP
        />
      </div>
    </motion.div>
  );
}
