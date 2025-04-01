
export type SkillLevel = 'beginner' | 'intermediate' | 'pro';

export interface Club {
  name: string;
  type: 'wood' | 'iron' | 'wedge' | 'putter';
  distances: {
    beginner: number;
    intermediate: number;
    pro: number;
  };
  customDistance?: number;
}

export interface GolfCourse {
  id: string;
  name: string;
  address: string;
  distance?: number; // Distance from user in miles
  holes: number;
  website?: string;
  latitude: number;
  longitude: number;
  thumbnail?: string;
}

export interface Shot {
  id: string;
  clubUsed: string;
  distance: number;
  accuracy: 'excellent' | 'good' | 'fair' | 'poor';
  timestamp: number;
  holeNumber: number;
}

export interface Player {
  id: string;
  name: string;
  scores: Record<number, number>; // Hole number to score
  totalScore: number;
}

export interface Round {
  id: string;
  courseId: string;
  courseName: string;
  date: number; // Unix timestamp
  players: Player[];
  shots: Shot[];
  completed: boolean;
}

export interface Position {
  latitude: number;
  longitude: number;
}
