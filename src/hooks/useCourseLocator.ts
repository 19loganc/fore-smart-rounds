
import { useState, useEffect } from "react";
import { GolfCourse, Position } from "@/types";
import { useLocation } from "@/hooks/useLocation";
import { useDistance } from "@/hooks/useDistance";
import { sampleCourses } from "@/data/golfData";

export const useCourseLocator = () => {
  const { position, error, isLoading } = useLocation();
  const [nearbyCourses, setNearbyCourses] = useState<GolfCourse[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const { calculateDistance } = useDistance();
  
  // Find courses near the user's location
  useEffect(() => {
    if (position) {
      setIsSearching(true);
      
      // In a real app, this would be an API call to a golf course database
      // For now, we'll use the sample courses and calculate their distance from the user
      const coursesWithDistance = sampleCourses.map(course => {
        const distanceInMeters = calculateDistance(
          position,
          { latitude: course.latitude, longitude: course.longitude }
        );
        const distanceInMiles = distanceInMeters / 1609.34; // Convert meters to miles
        
        return {
          ...course,
          distance: parseFloat(distanceInMiles.toFixed(1))
        };
      });
      
      // Sort by distance
      const sortedCourses = coursesWithDistance.sort((a, b) => 
        (a.distance || 0) - (b.distance || 0)
      );
      
      setNearbyCourses(sortedCourses);
      setIsSearching(false);
    }
  }, [position]);
  
  const searchCourses = (query: string) => {
    if (!query.trim()) {
      // If no query, return all courses sorted by distance
      return nearbyCourses;
    }
    
    // Filter courses by name or address containing the query
    const filtered = nearbyCourses.filter(course => 
      course.name.toLowerCase().includes(query.toLowerCase()) ||
      course.address.toLowerCase().includes(query.toLowerCase())
    );
    
    return filtered;
  };
  
  const getNearestCourse = (): GolfCourse | null => {
    if (nearbyCourses.length === 0) return null;
    return nearbyCourses[0];
  };
  
  return {
    nearbyCourses,
    isSearching,
    locationError: error,
    isLocationLoading: isLoading,
    searchCourses,
    getNearestCourse
  };
};
