"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { useScroll } from "@/hooks/use-scroll";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";
import { useUI } from "@/context/UIContext";
import { HCTP_SPRINGS } from "@/styles/animations";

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
  { href: "/#music", label: "Music" },
  { href: "/#tour", label: "Tour" },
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

  /**
   * RATIONALE: Custom Scroll Handler
   *
   * Next.js and browsers natively ignore hash links if the URL already contains the hash.
   * (e.g., clicking "#tour" when already at "/#tour" does nothing).
   *
   * We manually intercept the click to:
   * 1. Force a smooth scroll to the target element.
   * 2. Ensure the menu closes (`setIsOpen(false)`).
   * 3. Update the history stack without a page reload.
   */
  const handleScrollToSection = (e: React.MouseEvent, href: string) => {
    if (href.startsWith("/#")) {
      const id = href.replace("/#", "");
      const element = document.getElementById(id);
      if (element) {
        e.preventDefault();
        setIsOpen(false); // Close mobile menu if open
        element.scrollIntoView({ behavior: "smooth" });
        window.history.pushState(null, "", href);
      }
    }
  };

  return (
    <motion.header
      ref={navbarRef}
      initial={false}
      className={cn(
        "fixed top-0 left-0 right-0 z-50",
        isMenuMounted && "z-100",
      )}
    >
      {/* Background Layer with Gradient Blur */}
      <motion.div
        className="absolute inset-0 z-0 backdrop-blur-md pointer-events-none"
        initial={false}
        animate={{
          backgroundImage: isScrolled
            ? "linear-gradient(rgba(0, 0, 0, 0.9) 0%, rgba(0, 0, 0, 0.9) 75%, rgba(0, 0, 0, 0) 100%)"
            : "linear-gradient(rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0.8) 50%, rgba(0, 0, 0, 0) 100%)",
          maskImage: isScrolled
            ? "linear-gradient(to bottom, black 0%, black 75%, transparent 100%)"
            : "linear-gradient(to bottom, black 0%, black 50%, transparent 100%)",
        }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      />

      <nav className="relative z-10 flex items-center justify-between px-6 pt-4 pb-8 w-full max-w-[1400px] mx-auto h-(--header-height)">
        {/* Logo (Visible on both Mobile and Desktop when collision occurs) */}
        {/* Positioned absolutely: top-1/2 -translate-y-1/2.
            Mobile: left-12 (aligned with 48px offset).
            Desktop: left-1/2 (centered in the grid gap). */}
        <div className="absolute top-1/2 left-12 md:left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center">
          {collisions["logo"] && <Logo variant="nav" />}
        </div>

        {/* --- DESKTOP LINKS (Centered absolutely with Optical Alignment) --- */}
        {/* We use a Grid with 2 equal columns. This ensures the "center line" of the grid (the gap) 
            is always strictly in the center of the screen, regardless of text length. 
            Left item aligns right (end), Right item aligns left (start). */}
        <motion.menu
          className="hidden md:grid grid-cols-2 w-full max-w-[800px] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none m-0 p-0"
          initial={{ gap: "3rem" }}
          animate={{ gap: collisions["logo"] ? "12rem" : "3rem" }}
          transition={HCTP_SPRINGS.heavy}
        >
          {MENU_ITEMS.map((item, index) => (
            <li
              key={item.href}
              className={cn(
                "list-none pointer-events-auto",
                // First item (Music) pushes to the End (Right) of its column
                // Second item (Tour) pushes to the Start (Left) of its column
                index % 2 === 0 ? "justify-self-end" : "justify-self-start",
              )}
            >
              <Link
                href={item.href}
                onClick={(e) => handleScrollToSection(e, item.href)}
                className="font-ui text-xl text-foreground uppercase tracking-widest hover:text-accent transition-colors block"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </motion.menu>

        {/* --- MOBILE TOGGLE (Right) --- */}
        {/* Hidden on Desktop */}
        <button
          onClick={toggleOpen}
          className="md:hidden relative z-80 flex flex-col justify-between w-8 h-4 focus:outline-none ml-auto"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          <motion.span
            className="w-full h-[2px] bg-foreground block origin-center"
            variants={hamburgerLineVariants}
            animate={isOpen ? "open" : "closed"}
            custom={1}
          />
          <motion.span
            className="w-full h-[2px] bg-foreground block"
            variants={hamburgerLineVariants}
            animate={isOpen ? "open" : "closed"}
            custom={2}
          />
          <motion.span
            className="w-full h-[2px] bg-foreground block origin-center"
            variants={hamburgerLineVariants}
            animate={isOpen ? "open" : "closed"}
            custom={3}
          />
        </button>

        {/* --- MOBILE OVERLAY MENU --- */}
        <AnimatePresence onExitComplete={() => setIsMenuMounted(false)}>
          {isOpen && (
            <motion.menu
              initial="closed"
              animate="open"
              exit="closed"
              variants={menuVariants}
              className="fixed inset-0 bg-background/80 backdrop-blur-xl flex flex-col items-center justify-center z-70 h-dvh w-screen m-0 p-0 md:hidden"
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
                    onClick={(e) => handleScrollToSection(e, item.href)}
                  >
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </motion.menu>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
