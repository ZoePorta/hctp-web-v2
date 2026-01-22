"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { useScroll } from "@/hooks/use-scroll";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";
import { useUI } from "@/context/UIContext";

const menuVariants: Variants = {
  closed: {
    opacity: 0,
    scale: 1.1,
    transition: {
      duration: 0.5,
      ease: [0.76, 0, 0.24, 1], // Bezier for "heavy/viscous" feel
    },
  },
  open: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: [0.76, 0, 0.24, 1],
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  closed: { opacity: 0, y: 20 },
  open: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 24 },
  },
};

const hamburgerLineVariants: Variants = {
  closed: { rotate: 0, y: 0, opacity: 1 },
  open: (custom: number) => ({
    rotate: custom === 1 ? 45 : -45,
    y: custom === 1 ? 6 : -6,
    opacity: custom === 2 ? 0 : 1, // Middle line fades out
  }),
};

const MENU_ITEMS = [
  { href: "/tour", label: "Tour" },
  { href: "/music", label: "Music" },
  { href: "/merch", label: "Merch" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const isScrolled = useScroll(50);
  const [isOpen, setIsOpen] = useState(false);
  const { setHeaderRef, collisions } = useUI();
  const navbarRef = useRef<HTMLElement>(null);
  const [isMenuMounted, setIsMenuMounted] = useState(false);

  useEffect(() => {
    if (navbarRef.current) {
      setHeaderRef(navbarRef as React.RefObject<HTMLElement>);
    }
  }, [setHeaderRef]);

  const toggleOpen = () => {
    const nextState = !isOpen;
    setIsOpen(nextState);
    if (nextState) {
      setIsMenuMounted(true);
    }
  };

  return (
    <header
      ref={navbarRef}
      className={cn(
        "fixed top-0 left-0 right-0 transition-all duration-500",
        isMenuMounted ? "z-100" : "z-50",
        isScrolled
          ? "bg-background/90 backdrop-blur-md"
          : "bg-linear-to-b from-black/80 to-transparent",
      )}
    >
      <nav className="flex items-center justify-between px-6 py-4 w-full max-w-[1400px] mx-auto h-(--header-height)">
        {/* Logo */}
        {collisions["logo"] && <Logo variant="nav" />}

        {/* Hamburger Button */}
        <button
          onClick={toggleOpen}
          className="relative z-80 flex flex-col justify-between w-8 h-4 focus:outline-none ml-auto"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {/* Top Line */}
          <motion.span
            className="w-full h-[2px] bg-foreground block origin-center"
            variants={hamburgerLineVariants}
            animate={isOpen ? "open" : "closed"}
            custom={1}
          />
          {/* Middle Line */}
          <motion.span
            className="w-full h-[2px] bg-foreground block"
            variants={hamburgerLineVariants}
            animate={isOpen ? "open" : "closed"}
            custom={2}
          />
          {/* Bottom Line */}
          <motion.span
            className="w-full h-[2px] bg-foreground block origin-center"
            variants={hamburgerLineVariants}
            animate={isOpen ? "open" : "closed"}
            custom={3}
          />
        </button>

        {/* Overlay Menu */}
        <AnimatePresence onExitComplete={() => setIsMenuMounted(false)}>
          {isOpen && (
            <motion.menu
              initial="closed"
              animate="open"
              exit="closed"
              variants={menuVariants}
              className="fixed inset-0 bg-background/80 backdrop-blur-xl flex flex-col items-center justify-center z-70 h-dvh w-screen m-0 p-0"
            >
              {MENU_ITEMS.map((item) => (
                <motion.li
                  key={item.href}
                  variants={itemVariants}
                  className="list-none my-2 overflow-hidden"
                >
                  <Link
                    href={item.href}
                    className="font-ui text-5xl md:text-7xl text-foreground uppercase tracking-tighter hover:text-accent transition-colors block"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </motion.menu>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
