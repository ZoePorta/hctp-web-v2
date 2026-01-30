import { JsonTourAdapter } from "@/data/adapters/JsonTourAdapter";

export const Shows = async () => {
  const adapter = new JsonTourAdapter();
  const dates = await adapter.getUpcomingDates();

  return (
    <section id="tour" className="w-full py-24">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="flex flex-col gap-4 text-center items-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground uppercase tracking-wider">
            Tour <span className="text-accent">Dates</span>
          </h2>
          <div className="w-24 h-px bg-accent/50" />
        </div>

        <div className="flex flex-col space-y-4">
          {dates.map((show) => {
            const dateObj = new Date(show.date);
            const day = dateObj.toLocaleDateString("en-GB", { day: "2-digit" });
            const month = dateObj
              .toLocaleDateString("en-GB", { month: "short" })
              .toUpperCase();

            // Row Container
            return (
              <div
                key={show.id}
                className={`flex flex-row items-center justify-between border-b border-foreground/10 py-6 transition-opacity duration-300 gap-4 md:gap-8 ${
                  show.isSoldOut
                    ? "opacity-50 pointer-events-none"
                    : "opacity-100"
                }`}
              >
                {/* Date Box */}
                <div className="shrink-0">
                  <div className="bg-foreground text-background w-16 h-16 md:w-20 md:h-20 flex flex-col items-center justify-center font-bold">
                    <span className="text-2xl md:text-3xl font-heading leading-none">
                      {day}
                    </span>
                    <span className="text-xs md:text-sm font-heading tracking-wider leading-none">
                      {month}
                    </span>
                  </div>
                </div>

                {/* Venue & Location */}
                <div className="grow flex flex-col items-start text-left min-w-0 overflow-hidden">
                  <span className="text-lg md:text-2xl font-bold uppercase font-heading text-foreground tracking-wide truncate w-full">
                    {show.venueName}
                  </span>
                  <span className="text-foreground/60 uppercase tracking-widest font-body text-xs md:text-sm mt-1 truncate w-full">
                    {show.city}, {show.country}
                  </span>
                </div>

                {/* Action Button */}
                <div className="shrink-0 flex justify-end">
                  {show.isSoldOut ? (
                    <span className="px-4 py-2 md:px-8 md:py-3 bg-transparent text-foreground/50 uppercase text-xs md:text-sm font-bold tracking-widest font-ui border border-transparent whitespace-nowrap">
                      Sold Out
                    </span>
                  ) : (
                    <a
                      href={show.ticketsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 md:px-8 md:py-3 bg-transparent border border-foreground text-foreground hover:bg-foreground hover:text-background transition-all duration-300 uppercase text-xs md:text-sm font-bold tracking-widest font-ui whitespace-nowrap"
                    >
                      Tickets
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
