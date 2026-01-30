import { HeroFooter } from "@/components/modules/HeroFooter";
import { HeroLogoWrapper } from "@/components/modules/HeroLogoWrapper";
import { HeroVideo } from "@/components/modules/HeroVideo";
import { HardcodedHeroAdapter } from "@/data/adapters/HardcodedHeroAdapter";

export async function Hero() {
  const adapter = new HardcodedHeroAdapter();
  const data = await adapter.getHeroData();

  // TODO: Implement curtain effect (sticky/fixed) on scroll
  // TODO: Implement advanced scroll/collision animations for Footer elements in Phase 2
  return (
    <section
      id="hero"
      className="relative h-dvh flex flex-col items-center justify-center overflow-hidden"
    >
      {/* TODO: En la Fase 3, evaluar el uso de Cloudinary Video Player SDK si se requieren transformaciones dinámicas o streaming adaptativo (HLS/DASH). */}
      {/* While loading, we can show nothing or a placeholder. For now, render Video only if data exists.
          HeroVideo handles overlayClassName, so passing empty src might be bad if it tries to load it. */}
      {data && <HeroVideo src={data.videoSrc} />}
      <HeroLogoWrapper />
      <HeroFooter />
    </section>
  );
}
