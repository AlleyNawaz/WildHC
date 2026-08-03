export type Destination = {
  id: string;
  name: string;
  category: string;
  location: string;
  host: string;
  hostType: string;
  distance: string;
  dateRange: string;
  price: number;
  days: number;
  difficulty: "Level 1" | "Level 2" | "Level 3" | "Level 4";
  seatsLeft?: number;
  maxSeats: number;
  rating?: number;
  reviews?: number;
  image: string;
  isNew?: boolean;
};

export const categories = [
  { name: "Mountain Peaks", icon: "Mountain" },
  { name: "Lakes", icon: "Waves" },
  { name: "Meadows", icon: "Flower2" },
  { name: "Valleys", icon: "Map" },
  { name: "Camping Sites", icon: "Tent" },
  { name: "Waterfalls", icon: "Droplets" },
  { name: "Desert Adventures", icon: "Sun" },
  { name: "Winter Destinations", icon: "Snowflake" },
];

export const allDestinations: Destination[] = [
  {
    id: "musa-ka-musalla",
    name: "Siran Valley, Pakistan",
    location: "Musa Ka Musalla Trek",
    category: "Mountain Peaks",
    host: "Ali",
    hostType: "Expert Guide",
    distance: "145 kilometers away",
    dateRange: "Aug 15 - 18",
    price: 30000,
    days: 3,
    difficulty: "Level 2",
    maxSeats: 10,
    rating: 5.0,
    reviews: 43,
    image: "https://images.unsplash.com/photo-1588722234089-60dcbf512e0e?q=80&w=800&auto=format&fit=crop",
    isNew: false
  },
  {
    id: "fairy-meadows",
    name: "Diamer, Pakistan",
    location: "Fairy Meadows & Base Camp",
    category: "Meadows",
    host: "Zaman",
    hostType: "Local Host",
    distance: "420 kilometers away",
    dateRange: "Sep 2 - 7",
    price: 45000,
    days: 5,
    difficulty: "Level 1",
    maxSeats: 15,
    rating: 4.9,
    reviews: 128,
    image: "https://images.unsplash.com/photo-1589839462719-7c15147ccbe6?q=80&w=800&auto=format&fit=crop",
    isNew: true
  },
  {
    id: "kashmir-naran-trek",
    name: "Azad Kashmir, Pakistan",
    location: "Kashmir to Naran Trek",
    category: "Valleys",
    host: "Hassan",
    hostType: "Mountain Leader",
    distance: "230 kilometers away",
    dateRange: "Aug 10 - 16",
    price: 65000,
    days: 6,
    difficulty: "Level 3",
    seatsLeft: 2,
    maxSeats: 22,
    rating: 4.9,
    reviews: 18,
    image: "https://images.unsplash.com/photo-1627885773822-cf729dd7480a?q=80&w=800&auto=format&fit=crop",
    isNew: false
  },
  {
    id: "dudipatsar-lake",
    name: "Kaghan Valley, Pakistan",
    location: "Dudipatsar Lake Trek",
    category: "Lakes",
    host: "Ahmed",
    hostType: "Expert Guide",
    distance: "280 kilometers away",
    dateRange: "Aug 13 - 16",
    price: 30000,
    days: 3,
    difficulty: "Level 1",
    seatsLeft: 4,
    maxSeats: 22,
    rating: 4.8,
    reviews: 56,
    image: "https://images.unsplash.com/photo-1596700508537-b3528b7eec9b?q=80&w=800&auto=format&fit=crop",
    isNew: true
  },
  {
    id: "attabad-lake",
    name: "Hunza Valley, Pakistan",
    location: "Attabad Lake Experience",
    category: "Lakes",
    host: "Karim",
    hostType: "Local Guide",
    distance: "600 kilometers away",
    dateRange: "Oct 5 - 12",
    price: 85000,
    days: 7,
    difficulty: "Level 1",
    maxSeats: 12,
    rating: 4.99,
    reviews: 210,
    image: "https://images.unsplash.com/photo-1593452445657-617d12f6d2f3?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "deosai-plains",
    name: "Skardu, Pakistan",
    location: "Deosai Plains Camping",
    category: "Camping Sites",
    host: "Abbas",
    hostType: "Wilderness Expert",
    distance: "750 kilometers away",
    dateRange: "Sep 15 - 20",
    price: 55000,
    days: 6,
    difficulty: "Level 2",
    maxSeats: 8,
    rating: 4.95,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1518544866330-80410427b08d?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "rakaposhi",
    name: "Nagar Valley, Pakistan",
    location: "Rakaposhi Base Camp",
    category: "Mountain Peaks",
    host: "Salman",
    hostType: "Alpine Guide",
    distance: "620 kilometers away",
    dateRange: "Aug 20 - 25",
    price: 48000,
    days: 5,
    difficulty: "Level 2",
    maxSeats: 15,
    rating: 4.88,
    reviews: 64,
    image: "https://images.unsplash.com/photo-1522163182402-834f871fd851?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "sajikot-waterfall",
    name: "Havelian, Pakistan",
    location: "Sajikot Waterfall Day Trip",
    category: "Waterfalls",
    host: "Usman",
    hostType: "Local Host",
    distance: "95 kilometers away",
    dateRange: "Every Weekend",
    price: 5000,
    days: 1,
    difficulty: "Level 1",
    maxSeats: 20,
    rating: 4.7,
    reviews: 145,
    image: "https://images.unsplash.com/photo-1585807954130-746733246830?q=80&w=800&auto=format&fit=crop",
  }
];

export const allTrails = [
  "Trail 1", "Trail 2", "Trail 3 ⭐", "Trail 4", "Trail 5 ⭐⭐⭐", "Trail 6 (Leopard Zone)", "Trail 7",
  "Ridge Trail", "Kalinjer Trail", "Cactus Ridge", "Pir Sohawa Fire Track", "Saidpur Ridge Trail",
  "Monal Side Trail", "Talhar Ridge", "Jasmine Trail", "Bruti Waterfall", "Shumber Waterfall",
  "Shah Allah Ditta Trail", "Noori Waterfall", "Neela Sandh", "Umbrella Waterfall", "Sajikot Waterfall"
];
