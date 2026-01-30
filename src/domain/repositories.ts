import { MusicVideo, TourDate, HeroData } from "./models";

export interface MusicRepository {
  getLatestVideo(): Promise<MusicVideo>;
}

export interface TourRepository {
  getUpcomingDates(): Promise<TourDate[]>;
}

export interface HeroRepository {
  getHeroData(): Promise<HeroData>;
}
