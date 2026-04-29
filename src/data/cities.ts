import type { City } from "./types";

export const cities: City[] = [
  {
    id: "city-london",
    slug: "london",
    name: "London",
    country: "United Kingdom",
    timezone: "Europe/London",
    description:
      "London is one of the world's leading business hubs. Our London training programmes are delivered in central venues convenient to major transport links.",
  },
  {
    id: "city-dubai",
    slug: "dubai",
    name: "Dubai",
    country: "United Arab Emirates",
    timezone: "Asia/Dubai",
    description:
      "Dubai is the commercial heart of the Middle East. Our Dubai programmes attract delegates from across the GCC and wider region.",
  },
  {
    id: "city-istanbul",
    slug: "istanbul",
    name: "Istanbul",
    country: "Türkiye",
    timezone: "Europe/Istanbul",
    description:
      "Istanbul bridges Europe and Asia and serves as a key business destination. Our Istanbul training centre offers world-class facilities.",
  },
  // Future cities can be added here without touching any page code:
  // { id: "city-doha", slug: "doha", name: "Doha", country: "Qatar", timezone: "Asia/Qatar", description: "..." },
  // { id: "city-riyadh", slug: "riyadh", name: "Riyadh", country: "Saudi Arabia", timezone: "Asia/Riyadh", description: "..." },
  // { id: "city-singapore", slug: "singapore", name: "Singapore", country: "Singapore", timezone: "Asia/Singapore", description: "..." },
  // { id: "city-kl", slug: "kuala-lumpur", name: "Kuala Lumpur", country: "Malaysia", timezone: "Asia/Kuala_Lumpur", description: "..." },
];
