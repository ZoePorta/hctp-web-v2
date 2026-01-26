import dates from "@/data/dates.json";

export const Shows = () => {
  return (
    <section className="w-full py-24">
      <div className="container mx-auto px-4 max-w-5xl">
        <h2 className="text-4xl md:text-5xl font-heading text-center mb-16 uppercase tracking-wider text-accent">
          Tour Dates
        </h2>

        <div className="flex flex-col space-y-4">
          {dates.map((show) => (
            <div
              key={show.id}
              className="flex flex-col md:flex-row items-center justify-between border-b border-foreground/10 py-6"
            >
              {/* Date */}
              <div className="flex flex-col items-center md:items-start mb-4 md:mb-0 w-full md:w-1/4">
                <span className="text-xl font-bold font-heading tracking-widest text-foreground">
                  {new Date(show.date)
                    .toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "long",
                    })
                    .toUpperCase()}
                </span>
                <span className="text-sm text-foreground/60 font-body">
                  {new Date(show.date).getFullYear()}
                </span>
              </div>

              {/* Venue & Location */}
              <div className="flex flex-col items-center md:items-start mb-4 md:mb-0 w-full md:w-1/2">
                <span className="text-2xl font-bold uppercase font-heading text-foreground">
                  {show.venueName}
                </span>
                <span className="text-foreground/60 uppercase tracking-wide font-body">
                  {show.city}, {show.country}
                </span>
              </div>

              {/* Action Button */}
              <div className="w-full md:w-auto flex justify-center md:justify-end">
                {show.isSoldOut ? (
                  <span className="px-6 py-2 border border-foreground/20 text-foreground/40 uppercase text-sm tracking-widest cursor-not-allowed font-ui">
                    Sold Out
                  </span>
                ) : (
                  <a
                    href={show.ticketsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2 bg-foreground text-background hover:bg-accent hover:text-foreground transition-colors duration-300 uppercase text-sm font-bold tracking-widest font-ui"
                  >
                    Get Tickets
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
