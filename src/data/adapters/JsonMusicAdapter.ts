import { MusicVideo } from "@/domain/models";
import { MusicRepository } from "@/domain/repositories";
import musicData from "@/data/music.json";

export class JsonMusicAdapter implements MusicRepository {
  async getLatestVideo(): Promise<MusicVideo> {
    // Determine title to use: 'title' property or fallback to known title if missing
    // In strict Clean Architecture, we might want to ensure the JSON matches the entity closer,
    // but the adapter's job is to adapt.

    return Promise.resolve({
      title: musicData.title,
      description: musicData.description,
      videoSrc: musicData.videoSrc,
      coverImageSrc: musicData.coverImageSrc,
    });
  }
}
