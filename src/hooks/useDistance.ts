
import { Position } from "@/types";

// Haversine formula to calculate distance between two points
export const useDistance = () => {
  const calculateDistance = (point1: Position, point2: Position): number => {
    const toRad = (value: number) => (value * Math.PI) / 180;
    const R = 6371e3; // Earth's radius in meters
    
    const lat1Rad = toRad(point1.latitude);
    const lat2Rad = toRad(point2.latitude);
    const deltaLat = toRad(point2.latitude - point1.latitude);
    const deltaLng = toRad(point2.longitude - point1.longitude);
    
    const a = 
      Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
      Math.cos(lat1Rad) * Math.cos(lat2Rad) *
      Math.sin(deltaLng / 2) * Math.sin(deltaLng / 2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;
    
    return distance;
  };

  const calculateDistanceInYards = (point1: Position, point2: Position): number => {
    const meters = calculateDistance(point1, point2);
    return Math.round(meters * 1.09361); // Convert to yards
  };

  const metersToYards = (meters: number): number => {
    return Math.round(meters * 1.09361);
  };

  const yardsToMeters = (yards: number): number => {
    return Math.round(yards / 1.09361);
  };

  return {
    calculateDistance,
    calculateDistanceInYards,
    metersToYards,
    yardsToMeters
  };
};
