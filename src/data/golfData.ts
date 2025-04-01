
import { Club, GolfCourse } from "@/types";

export const defaultClubs: Club[] = [
  {
    name: "Driver",
    type: "wood",
    distances: {
      beginner: 200,
      intermediate: 230,
      pro: 270
    }
  },
  {
    name: "3-Wood",
    type: "wood",
    distances: {
      beginner: 180,
      intermediate: 210,
      pro: 240
    }
  },
  {
    name: "5-Wood",
    type: "wood",
    distances: {
      beginner: 170,
      intermediate: 195,
      pro: 220
    }
  },
  {
    name: "4-Iron",
    type: "iron",
    distances: {
      beginner: 150,
      intermediate: 170,
      pro: 190
    }
  },
  {
    name: "5-Iron",
    type: "iron",
    distances: {
      beginner: 140,
      intermediate: 160,
      pro: 180
    }
  },
  {
    name: "6-Iron",
    type: "iron",
    distances: {
      beginner: 130,
      intermediate: 150,
      pro: 170
    }
  },
  {
    name: "7-Iron",
    type: "iron",
    distances: {
      beginner: 120,
      intermediate: 140,
      pro: 160
    }
  },
  {
    name: "8-Iron",
    type: "iron",
    distances: {
      beginner: 110,
      intermediate: 130,
      pro: 150
    }
  },
  {
    name: "9-Iron",
    type: "iron",
    distances: {
      beginner: 95,
      intermediate: 115,
      pro: 135
    }
  },
  {
    name: "Pitching Wedge",
    type: "wedge",
    distances: {
      beginner: 80,
      intermediate: 100,
      pro: 120
    }
  },
  {
    name: "Sand Wedge",
    type: "wedge",
    distances: {
      beginner: 60,
      intermediate: 80,
      pro: 100
    }
  },
  {
    name: "Lob Wedge",
    type: "wedge",
    distances: {
      beginner: 45,
      intermediate: 65,
      pro: 85
    }
  },
  {
    name: "Putter",
    type: "putter",
    distances: {
      beginner: 20,
      intermediate: 20,
      pro: 20
    }
  }
];

export const sampleCourses: GolfCourse[] = [
  {
    id: "1",
    name: "Pine Valley Golf Club",
    address: "Pine Valley, NJ",
    holes: 18,
    website: "https://www.pinevalleygolfclub.com",
    latitude: 39.7879,
    longitude: -74.9702,
    thumbnail: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?ixlib=rb-4.0.3"
  },
  {
    id: "2",
    name: "Augusta National Golf Club",
    address: "Augusta, GA",
    holes: 18,
    website: "https://www.masters.com",
    latitude: 33.5022,
    longitude: -82.0232,
    thumbnail: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?ixlib=rb-4.0.3"
  },
  {
    id: "3",
    name: "Pebble Beach Golf Links",
    address: "Pebble Beach, CA",
    holes: 18,
    website: "https://www.pebblebeach.com",
    latitude: 36.5725,
    longitude: -121.9486,
    thumbnail: "https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?ixlib=rb-4.0.3"
  },
  {
    id: "4",
    name: "St. Andrews Old Course",
    address: "St. Andrews, Scotland",
    holes: 18,
    website: "https://www.standrews.com",
    latitude: 56.3452,
    longitude: -2.8038,
    thumbnail: "https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?ixlib=rb-4.0.3"
  },
  {
    id: "5",
    name: "Oakmont Country Club",
    address: "Oakmont, PA",
    holes: 18,
    website: "https://www.oakmont-countryclub.org",
    latitude: 40.5284,
    longitude: -79.8304,
    thumbnail: "https://images.unsplash.com/photo-1609773448500-14d8ce682f63?ixlib=rb-4.0.3"
  }
];

export const getRecommendedClub = (
  distance: number, 
  skillLevel: string,
  clubs: Club[]
): Club => {
  let bestClub = clubs[0];
  let smallestDifference = Math.abs(clubs[0].distances[skillLevel as keyof typeof clubs[0].distances] - distance);

  for (const club of clubs) {
    const clubDistance = club.customDistance || club.distances[skillLevel as keyof typeof club.distances];
    const difference = Math.abs(clubDistance - distance);
    
    if (difference < smallestDifference) {
      smallestDifference = difference;
      bestClub = club;
    }
  }

  return bestClub;
};
