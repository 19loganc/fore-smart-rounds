
import { useState, useEffect } from "react";
import { GolfCourse, Position } from "@/types";
import { useLocation } from "@/hooks/useLocation";
import { useDistance } from "@/hooks/useDistance";
import { sampleCourses } from "@/data/golfData";
import { essexLondonCourses } from "@/data/ukGolfCourses";
import { searchGolfCoursesNearby } from "@/utils/mapkit-integration";

export const useCourseLocator = () => {
  const { position, error, isLoading } = useLocation();
  const [nearbyCourses, setNearbyCourses] = useState<GolfCourse[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const { calculateDistance } = useDistance();
  
  // Combine all course data
  const allCourses = [...sampleCourses, ...essexLondonCourses];
  
  // Find courses near the user's location
  useEffect(() => {
    if (position) {
      setIsSearching(true);
      
      const findCourses = async () => {
        try {
          // Attempt to use MapKit to find courses (would work in a real implementation)
          const mapKitCourses = await searchGolfCoursesNearby(position);
          
          // For demonstration, we'll use our predefined courses
          const coursesWithDistance = allCourses.map(course => {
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
        } catch (err) {
          console.error("Error finding courses:", err);
        } finally {
          setIsSearching(false);
        }
      };
      
      findCourses();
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
