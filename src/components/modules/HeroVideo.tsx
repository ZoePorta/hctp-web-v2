import { cn } from "@/lib/utils";

interface HeroVideoProps {
  src: string;
  className?: string;
  overlayClassName?: string;
}

export function HeroVideo({
  src,
  className,
  overlayClassName,
}: HeroVideoProps) {
  return (
    <div
      className={cn(
        "absolute inset-0 w-full h-full -z-10 overflow-hidden",
        className,
      )}
      aria-hidden="true"
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="w-full h-full object-cover"
      >
        <source src={src} type="video/mp4" />
      </video>

      {/* Overlay (Vignette) */}
      <div
        className={cn(
          "absolute inset-0 bg-linear-to-b from-black/70 via-transparent to-background pointer-events-none",
          overlayClassName,
        )}
      />
    </div>
  );
}
