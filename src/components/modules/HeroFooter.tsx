"use client";

import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import {
  SiInstagram,
  SiSpotify,
  SiTiktok,
  SiYoutube,
  SiBandcamp,
} from "react-icons/si";
import { ChevronsDown } from "lucide-react";

import socials from "@/data/socials.json";
import { HCTP_SPRINGS } from "@/styles/animations";
import { useScrollDirection } from "@/hooks/use-scroll-direction";

// Map string names from JSON to actual React components
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  SiInstagram,
  SiSpotify,
  SiTiktok,
  SiYoutube,
  SiBandcamp,
};

export function HeroFooter() {
  const { scrollY } = useScroll();
  const [showChevron, setShowChevron] = useState(true);
  const scrollDirection = useScrollDirection();
  // If direction is 'down', hide (y: 200). If 'up' or null (start), show (y: 0).
  // We can also check if we are at the very top to ensure it's visible initially.
  // The hook initializes as null.
  const isHidden = scrollDirection === "down";

  useMotionValueEvent(scrollY, "change", (latest) => {
    setShowChevron(latest < 50);
  });

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex flex-col items-center pb-8 gap-8 pointer-events-none">
      {/* Chevron Block */}
      <div className="pointer-events-auto min-h-[32px]">
        <AnimatePresence>
          {showChevron && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, y: [0, 10] }}
              exit={{ opacity: 0 }}
              transition={{
                ...HCTP_SPRINGS.heavy,
                repeat: Infinity,
                repeatType: "reverse",
                opacity: { duration: 0.3 }, // Separate opacity duration
              }}
            >
              <ChevronsDown className="h-8 w-8 text-white opacity-50" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Social Block - Animated based on Scroll Direction */}
      {/* 
        "se ocultarán saliendose de la página (hacia abajo)" -> y: "100%" or positive px
        "volverán a su posición normal" -> y: 0
        Use HCTP_SPRINGS.heavy
      */}
      <motion.div
        className="flex gap-6 pointer-events-auto md:absolute md:right-8 md:bottom-8"
        initial={{ y: 0 }}
        animate={{ y: isHidden ? 200 : 0 }} // 200px should be enough to exit screen from bottom-8 (approx 32px + padding)
        transition={HCTP_SPRINGS.heavy}
      >
        {socials.map((social) => {
          const IconComponent = iconMap[social.iconName];
          if (!IconComponent) return null;

          return (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white opacity-50 transition-opacity hover:opacity-100"
              aria-label={social.name}
            >
              <IconComponent className="h-6 w-6" />
            </a>
          );
        })}
      </motion.div>
    </div>
  );
}
