export type Destination = {
  slug: string;
  name: string;
  country: string;
  region: string;
  note: string;
  description: string;
  image: string;
  featured?: string;
  bestFor: string[];
  season: string;
  days: string;
};

export const destinations: Destination[] = [
  {
    slug: "maldives",
    name: "The Maldives",
    country: "Indian Ocean",
    region: "Islands",
    note: "Oceanfront serenity",
    description:
      "A constellation of quiet islands where the horizon belongs to you. Drift between overwater sanctuaries, warm lagoons, and the unhurried rhythm of the sea.",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1800&q=88",
    featured: "01 / THE ISLAND EDIT",
    bestFor: ["Slow days", "Ocean", "Honeymoons"],
    season: "November – April",
    days: "5–8 days",
  },
  {
    slug: "bali",
    name: "Bali",
    country: "Indonesia",
    region: "Islands",
    note: "A softer kind of wild",
    description:
      "Jungle folds, volcanic mornings and a deep-rooted sense of ritual. Bali rewards the curious with a thousand small moments that feel entirely your own.",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1800&q=88",
    bestFor: ["Culture", "Wellness", "Nature"],
    season: "May – September",
    days: "6–10 days",
  },
  {
    slug: "santorini",
    name: "Santorini",
    country: "Greece",
    region: "Mediterranean",
    note: "The long way around",
    description:
      "Follow the caldera’s edge through whitewashed villages, volcanic vineyards, and evenings that stretch beautifully into the Aegean blue.",
    image:
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1800&q=88",
    bestFor: ["Sunsets", "Food & wine", "Couples"],
    season: "April – October",
    days: "4–6 days",
  },
  {
    slug: "kyoto",
    name: "Kyoto",
    country: "Japan",
    region: "East Asia",
    note: "A quieter kind of magic",
    description:
      "A city best discovered on foot: through moss gardens, lantern-lit lanes, and the meditative hush of a tea room just before dusk.",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1800&q=88",
    bestFor: ["Culture", "Food", "Slow travel"],
    season: "March – May",
    days: "4–7 days",
  },
  {
    slug: "swiss-alps",
    name: "Swiss Alps",
    country: "Switzerland",
    region: "Mountains",
    note: "Beyond the clouds",
    description:
      "Wake to the sound of nothing at all. Alpine trails, wood-smoke evenings and a horizon that makes the world feel wonderfully wide.",
    image:
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1800&q=88",
    bestFor: ["Hiking", "Fresh air", "Winter"],
    season: "June – September",
    days: "5–8 days",
  },
  {
    slug: "amalfi-coast",
    name: "Amalfi Coast",
    country: "Italy",
    region: "Mediterranean",
    note: "La dolce far niente",
    description:
      "A coastline made for taking the scenic route: lemon groves, hidden coves, and lunches that have no reason to end.",
    image:
      "https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?auto=format&fit=crop&w=1800&q=88",
    bestFor: ["Food & wine", "Coast", "Road trips"],
    season: "May – September",
    days: "5–7 days",
  },
  {
    slug: "iceland",
    name: "Iceland",
    country: "Iceland",
    region: "Nordic",
    note: "The edge of everything",
    description:
      "A place of elemental beauty, where glaciers meet black-sand shores and the road itself becomes part of the story.",
    image:
      "https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=1800&q=88",
    bestFor: ["Adventure", "Road trips", "Wild places"],
    season: "June – August",
    days: "6–9 days",
  },
  {
    slug: "seychelles",
    name: "Seychelles",
    country: "Indian Ocean",
    region: "Islands",
    note: "Somewhere between sea & sky",
    description:
      "Granite-framed beaches, lush interiors, and a pace of life that reminds you there is nowhere else you need to be.",
    image:
      "https://images.unsplash.com/photo-1589979481223-deb893043163?auto=format&fit=crop&w=1800&q=88",
    bestFor: ["Ocean", "Nature", "Seclusion"],
    season: "April – May",
    days: "6–9 days",
  },
];

export type Stay = {
  name: string;
  destination: string;
  destinationSlug: string;
  country: string;
  style: string;
  price: number;
  rating: string;
  image: string;
  detail: string;
};

export const stays: Stay[] = [
  {
    name: "Soneva Jani",
    destination: "Noonu Atoll",
    destinationSlug: "maldives",
    country: "Maldives",
    style: "Private island",
    price: 1850,
    rating: "5.0",
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1400&q=88",
    detail: "Overwater villas, open skies, barefoot luxury.",
  },
  {
    name: "Aman Kyoto",
    destination: "Takagamine",
    destinationSlug: "kyoto",
    country: "Japan",
    style: "Forest retreat",
    price: 2200,
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1400&q=88",
    detail: "A hidden garden sanctuary on the edge of the city.",
  },
  {
    name: "Il San Pietro",
    destination: "Positano",
    destinationSlug: "amalfi-coast",
    country: "Italy",
    style: "Coastal hideaway",
    price: 1450,
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1400&q=88",
    detail: "A private path to the sea, carved into the cliffs.",
  },
  {
    name: "COMO Shambhala Estate",
    destination: "Ubud",
    destinationSlug: "bali",
    country: "Indonesia",
    style: "Forest retreat",
    price: 840,
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1400&q=88",
    detail: "A restorative hideaway in the heart of the jungle.",
  },
  {
    name: "The Retreat at Blue Lagoon",
    destination: "Grindavík",
    destinationSlug: "iceland",
    country: "Iceland",
    style: "Design hotel",
    price: 1320,
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=88",
    detail: "A considered stay for those who notice the details.",
  },
];

export type Story = {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  image: string;
  excerpt: string;
  body: string[];
};

export const stories: Story[] = [
  {
    slug: "quiet-art-of-kyoto",
    title: "The quiet art of getting lost in Kyoto",
    category: "FIELD NOTES",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?auto=format&fit=crop&w=1400&q=88",
    excerpt: "A slower itinerary for a city that reveals itself in the in-between.",
    body: [
      "Kyoto rewards the early riser, but not because there is more to see. It is because the city belongs to a different tempo before the day begins: shutters half-open, the first kettle steaming, a bicycle passing without a sound.",
      "Take the narrow lane that looks like it goes nowhere. Let the garden be the whole afternoon. In a teahouse, the ritual is not a pause between plans; it is the plan. The small details — a seasonal sweet, the sound of water, the light changing on a wooden wall — are the things you carry home.",
      "Leave one day unmarked. Kyoto has a way of meeting you there.",
    ],
  },
  {
    slug: "blue-hour-mediterranean",
    title: "At the water’s edge, somewhere in the Med",
    category: "THE LONG WAY",
    readTime: "8 min read",
    image:
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1400&q=88",
    excerpt: "On the pleasure of leaving the map folded and following the light.",
    body: [
      "There is a particular blue that arrives just before evening on the Mediterranean. It softens the edges of the day and makes even a familiar coastline feel newly discovered.",
      "We took the road without a name, stopping when the sea appeared between the houses. A table was set for two beneath a canopy of vines; lunch lasted until the light began its slow descent. No reservation, no hurry, no better view waiting around the next bend.",
      "Sometimes the long way is simply the way that lets you notice.",
    ],
  },
  {
    slug: "rooms-with-a-view",
    title: "Rooms that make you stay a little longer",
    category: "STAY AWHILE",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=88",
    excerpt: "Five design-led hideaways where the view is part of the story.",
    body: [
      "The best rooms do not ask for your attention. They give it back. A window that frames the morning without trying to improve it; a chair placed where the last light falls; materials that feel more like the landscape than a design decision.",
      "We look for stays with a sense of belonging. Not only to their setting, but to the people who made them — the local stone, the family recipe, the small gesture that could only happen here.",
      "When a room helps you slow down, the view becomes more than something to look at. It becomes part of the reason you came.",
    ],
  },
];

export const experiences = [
  {
    name: "Private island escapes",
    category: "ISLANDS",
    image:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1700&q=88",
    description: "A horizon of your own.",
  },
  {
    name: "Mountain retreats",
    category: "HIGH PLACES",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1700&q=88",
    description: "Find your altitude.",
  },
  {
    name: "Ocean adventures",
    category: "ON THE WATER",
    image:
      "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1700&q=88",
    description: "Let the tide set the pace.",
  },
  {
    name: "Cultural journeys",
    category: "IN GOOD COMPANY",
    image:
      "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=1700&q=88",
    description: "Go a little deeper.",
  },
  {
    name: "Romantic getaways",
    category: "JUST THE TWO",
    image:
      "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1700&q=88",
    description: "Make time feel different.",
  },
];
