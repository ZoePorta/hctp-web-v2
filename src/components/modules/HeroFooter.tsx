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
    <div className="flex flex-col items-center grow w-full pb-8">
      {/* Social Block */}
      <div className="flex gap-6 mt-8">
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

      {/* Chevron Block */}
      <div className="grow flex items-end justify-center">
        <ChevronsDown className="h-8 w-8 text-white opacity-50 animate-bounce" />
      </div>
    </div>
  );
}
