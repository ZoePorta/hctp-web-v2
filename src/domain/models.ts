export interface MusicVideo {
  title: string;
  description: string;
  videoSrc: string;
  coverImageSrc: string;
}

export interface TourDate {
  id: string;
  date: string; // ISO 8601 format
  venueName: string;
  city: string;
  country: string;
  ticketsUrl: string;
  isSoldOut: boolean;
}

export interface HeroData {
  videoSrc: string;
  // Future extensibility: posterImage, title, etc.
}
