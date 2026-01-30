import { JsonTourAdapter } from "@/data/adapters/JsonTourAdapter";

export async function JsonLd() {
  const adapter = new JsonTourAdapter();
  const dates = await adapter.getUpcomingDates();

  const events = dates.map((date) => ({
    "@type": "MusicEvent",
    name: `Here Comes The Pain at ${date.venueName}`,
    startDate: date.date,
    location: {
      "@type": "Place",
      name: date.venueName,
      address: {
        "@type": "PostalAddress",
        addressLocality: date.city,
        addressCountry: date.country,
      },
    },
    offers: {
      "@type": "Offer",
      url: date.ticketsUrl,
      availability: date.isSoldOut
        ? "https://schema.org/SoldOut"
        : "https://schema.org/InStock",
    },
  }));

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MusicGroup",
        name: "Here Comes The Pain",
        url: "https://hctp.band",
        logo: "https://res.cloudinary.com/dqybqjjof/image/upload/v1769452294/poster_qcykr9.png",
        sameAs: [
          "https://www.instagram.com/herecomesthepain",
          // Add other specific socials if available or hardcode them
        ],
        genre: "Groove Metal",
      },
      ...events,
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
