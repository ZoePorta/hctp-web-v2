"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { motion } from "framer-motion";

interface LocalVideoProps {
  src: string;
  posterSrc: string;
  title: string;
}

export function LocalVideo({ src, posterSrc, title }: LocalVideoProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlay = () => {
    setIsPlaying(true);
    // Use a timeout to ensure element render before play
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.play();
      }
    }, 0);
  };

  return (
    <div className="relative w-full h-full overflow-hidden group bg-black">
      {isPlaying ? (
        <video
          ref={videoRef}
          src={src}
          className="w-full h-full object-cover absolute inset-0"
          controls
          autoPlay
          title={title}
        >
          Your browser does not support the video tag.
        </video>
      ) : (
        <>
          {/* Thumbnail */}
          <Image
            src={posterSrc}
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
            onClick={handlePlay}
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
