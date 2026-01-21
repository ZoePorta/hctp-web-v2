"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion, type Transition } from "framer-motion";
import { cn } from "@/lib/utils";

const MotionLink = motion.create(Link);

interface LogoProps {
  variant?: "hero" | "nav";
  className?: string;
}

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
        className,
      )}
      transition={transition}
      aria-label="Home"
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
          className="object-contain"
          priority
        />
      </div>
    </MotionLink>
  );
}
