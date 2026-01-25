import { LocalVideo } from "@/components/ui/LocalVideo";
import musicData from "@/data/music.json";

export function MusicSection() {
  const { videoSrc, coverImageSrc, title, description } = musicData;

  return (
    <section className="w-full bg-background flex justify-center py-24 px-6 border-b border-white/5">
      <div className="w-full max-w-7xl flex flex-col gap-12">
        {/* Header */}
        <header className="flex flex-col gap-4 text-center items-center">
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground uppercase tracking-wider">
            Latest <span className="text-accent">Visuals</span>
          </h2>
          <div className="w-24 h-px bg-accent/50" />
          <p className="font-body text-white/60 max-w-2xl text-lg">
            {description}
          </p>
        </header>

        {/* Video Container */}
        {/* TODO: Implement glitch effect on Play button */}
        <div className="w-full aspect-video rounded-sm border border-white/10 overflow-hidden shadow-2xl shadow-black/50 bg-neutral-900">
          <LocalVideo src={videoSrc} posterSrc={coverImageSrc} title={title} />
        </div>

        {/* Footer/Meta */}
        <footer className="flex justify-between items-center text-sm uppercase tracking-widest text-white/40 border-t border-white/5 pt-6">
          <span>Official Music Video</span>
          <span>{title}</span>
        </footer>
      </div>
    </section>
  );
}
