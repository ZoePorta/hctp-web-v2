"use client";

import { useState } from "react";
import Image from "next/image";
import { Play, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

interface LiteYouTubeProps {
  videoId: string;
  title: string;
}

export function LiteYouTube({ videoId, title }: LiteYouTubeProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isIframeLoaded, setIsIframeLoaded] = useState(false);

  return (
    <div className="relative w-full h-full overflow-hidden group">
      {isPlaying ? (
        <>
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
            title={title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            onLoad={() => setIsIframeLoaded(true)}
            className="w-full h-full absolute inset-0 z-10"
          />
          {!isIframeLoaded && (
            <div className="absolute inset-0 flex items-center justify-center bg-black z-0">
              <Loader2 className="w-10 h-10 text-accent animate-spin" />
            </div>
          )}
        </>
      ) : (
        <>
          {/* Thumbnail */}
          <Image
            src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
            alt={`Cover of ${title}`}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            priority={false}
          />

          {/* Overlay/Tint */}
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />

          {/* Play Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsPlaying(true)}
            className="absolute inset-0 flex items-center justify-center m-auto w-20 h-20 bg-accent/90 rounded-full text-foreground shadow-2xl z-10 hover:bg-accent transition-colors cursor-pointer border-2 border-white/10 backdrop-blur-xs"
            aria-label={`Play video: ${title}`}
          >
            <Play className="w-8 h-8 fill-current ml-1" />
          </motion.button>
        </>
      )}
    </div>
  );
}
