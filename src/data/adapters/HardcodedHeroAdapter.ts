import { HeroData } from "@/domain/models";
import { HeroRepository } from "@/domain/repositories";

export class HardcodedHeroAdapter implements HeroRepository {
  async getHeroData(): Promise<HeroData> {
    return Promise.resolve({
      videoSrc:
        "https://res.cloudinary.com/dqybqjjof/video/upload/v1769449751/Web_u6wrlo.mp4",
    });
  }
}
