import { HeroFooter } from "@/components/modules/HeroFooter";
import { HeroLogoWrapper } from "@/components/modules/HeroLogoWrapper";
import { HeroVideo } from "@/components/modules/HeroVideo";

export function Hero() {
  // TODO: Implement curtain effect (sticky/fixed) on scroll
  return (
    <section
      id="hero"
      className="relative h-dvh flex flex-col items-center justify-center overflow-hidden"
    >
      <HeroVideo src="/videos/Web.mp4" />
      <div className="grow" />{" "}
      {/* Spacer to push Logo to center (balanced by Footer grow) */}
      <HeroLogoWrapper />
      <HeroFooter />
    </section>
  );
}
