import { HeroLogoWrapper } from "@/components/modules/HeroLogoWrapper";
import { HeroVideo } from "@/components/modules/HeroVideo";

export function Hero() {
  // TODO: Implement curtain effect (sticky/fixed) on scroll
  return (
    <section
      id="hero"
      className="relative min-h-dvh flex items-center justify-center overflow-hidden"
    >
      <HeroVideo src="/videos/Web.mp4" />
      <HeroLogoWrapper />
    </section>
  );
}
