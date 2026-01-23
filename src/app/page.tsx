import type { Metadata } from "next";
import { HeroLogoWrapper } from "@/components/modules/HeroLogoWrapper";
import { HeroVideo } from "@/components/modules/HeroVideo";
import { MusicSection } from "@/components/modules/MusicSection";

export const metadata: Metadata = {
  title: "Here Comes The Pain | Official Site",
  description:
    "Enter the Obsidian Lounge. Experience the visceral weight of Groove Metal. The official digital headquarters of Here Comes The Pain.",
};

/**
 * Homepage - Server Component
 *
 * This component remains a Server Component to optimize the Largest Contentful Paint (LCP).
 * By rendering the initial structural HTML on the server, we ensure the fastest possible
 * First Paint before the client-side JavaScript takes over for the interactive Logo.
 */
export default function Home() {
  return (
    <main>
      <section
        id="hero"
        className="relative min-h-dvh flex items-center justify-center overflow-hidden"
      >
        <HeroVideo src="/videos/Web.mp4" />
        <HeroLogoWrapper />
      </section>

      <MusicSection />
    </main>
  );
}
