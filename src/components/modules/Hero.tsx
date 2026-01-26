import { HeroFooter } from "@/components/modules/HeroFooter";
import { HeroLogoWrapper } from "@/components/modules/HeroLogoWrapper";
import { HeroVideo } from "@/components/modules/HeroVideo";

export function Hero() {
  // TODO: Implement curtain effect (sticky/fixed) on scroll
  // TODO: Implement advanced scroll/collision animations for Footer elements in Phase 2
  return (
    <section
      id="hero"
      className="relative h-dvh flex flex-col items-center justify-center overflow-hidden"
    >
      {/* TODO: En la Fase 3, evaluar el uso de Cloudinary Video Player SDK si se requieren transformaciones dinámicas o streaming adaptativo (HLS/DASH). */}
      <HeroVideo src="https://res.cloudinary.com/dqybqjjof/video/upload/v1769449751/Web_u6wrlo.mp4" />
      <HeroLogoWrapper />
      <HeroFooter />
    </section>
  );
}
