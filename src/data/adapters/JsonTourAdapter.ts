import { TourDate } from "@/domain/models";
import { TourRepository } from "@/domain/repositories";
import datesData from "@/data/dates.json";

export class JsonTourAdapter implements TourRepository {
  async getUpcomingDates(): Promise<TourDate[]> {
    // Filter out past dates if necessary, or just return raw data logic.
    // For now, mirroring existing behavior which seems to show all.
    // Actually existing implementation doesn't seem to filter by date, let's keep it 1:1 for refactor.

    return Promise.resolve(
      datesData.map((item) => ({
        id: item.id,
        date: item.date,
        venueName: item.venueName,
        city: item.city,
        country: item.country,
        ticketsUrl: item.ticketsUrl,
        isSoldOut: item.isSoldOut,
      })),
    );
  }
}
