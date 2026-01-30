import { JsonMusicAdapter } from "@/data/adapters/JsonMusicAdapter";
import Image from "next/image";

export async function MusicSection() {
  const adapter = new JsonMusicAdapter();
  const data = await adapter.getLatestVideo();

  if (!data) {
    return null;
  }

  const { videoSrc, coverImageSrc, title, description } = data;

  return (
    <section
      id="music"
      className="w-full bg-background flex justify-center py-24 px-6 border-b border-white/5"
    >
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

        {/* Video Container (Smart Redirect) */}
        {/* TODO: Implement glitch effect on Play button */}
        {/* TODO: In the next sprint, add a video micro-loop preview if Cloudinary free tier allows it */}
        <a
          href={videoSrc}
          target="_blank"
          rel="noopener noreferrer"
          className="group w-full aspect-video rounded-sm border border-white/10 overflow-hidden shadow-2xl shadow-black/50 bg-neutral-900 relative block"
        >
          {/* Poster Image */}
          <Image
            src={coverImageSrc}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 80vw"
            className="object-cover opacity-80 group-hover:opacity-60 transition-opacity duration-500"
          />

          {/* Play Button Overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border border-white/30 flex items-center justify-center bg-black/40 group-hover:bg-accent/40 group-hover:border-accent/50 transition-all duration-300 backdrop-blur-sm">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-10 h-10 md:w-12 md:h-12 text-white ml-1 group-hover:scale-110 transition-transform duration-300"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        </a>

        {/* Footer/Meta */}
        <footer className="flex justify-between items-center text-sm uppercase tracking-widest text-white/40 border-t border-white/5 pt-6">
          <span>Official Music Video</span>
          <span>{title}</span>
        </footer>
      </div>
    </section>
  );
}
