"use client";

import {
  SiInstagram,
  SiSpotify,
  SiTiktok,
  SiYoutube,
  SiBandcamp,
} from "react-icons/si";
import { ChevronsDown } from "lucide-react";

import socials from "@/data/socials.json";

// Map string names from JSON to actual React components
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  SiInstagram,
  SiSpotify,
  SiTiktok,
  SiYoutube,
  SiBandcamp,
};

export function HeroFooter() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex flex-col items-center pb-8 gap-4 pointer-events-none">
      {/* Chevron Block */}
      <div className="pointer-events-auto">
        <ChevronsDown className="h-8 w-8 text-white opacity-50 animate-bounce" />
      </div>

      {/* Social Block */}
      <div className="flex gap-6 pointer-events-auto">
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
      </div>
    </div>
  );
}
