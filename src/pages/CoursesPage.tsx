
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";
import { Card } from "@/components/ui/card";
import { RefreshCw, Search } from "lucide-react";
import CourseList from "@/components/CourseList";
import { useGolf } from "@/contexts/GolfContext";
import { useLocation } from "@/hooks/useLocation";
import { useDistance } from "@/hooks/useDistance";
import { GolfCourse, Position } from "@/types";
import { sampleCourses } from "@/data/golfData";
import { v4 as uuidv4 } from 'uuid';

const CoursesPage = () => {
  const navigate = useNavigate();
  const { position, getCurrentPosition, isLoading } = useLocation();
  const { calculateDistance } = useDistance();
  const { setCurrentCourse } = useGolf();
  const { toast } = useToast();
  
  const [searchTerm, setSearchTerm] = useState("");
  const [courses, setCourses] = useState<GolfCourse[]>([]);
  
  useEffect(() => {
    if (position) {
      updateCoursesWithDistance(position);
    }
  }, [position]);
  
  const updateCoursesWithDistance = (currentPosition: Position) => {
    // In a real app, we would fetch courses from an API
    // For now, we'll use our sample courses and calculate distance
    const coursesWithDistance = sampleCourses.map(course => {
      const distance = calculateDistance(
        currentPosition,
        { latitude: course.latitude, longitude: course.longitude }
      ) / 1609.34; // Convert meters to miles
      
      return {
        ...course,
        distance
      };
    });
    
    // Sort by distance
    const sortedCourses = coursesWithDistance.sort((a, b) => 
      (a.distance || Infinity) - (b.distance || Infinity)
    );
    
    setCourses(sortedCourses);
  };
  
  const handleRefresh = () => {
    getCurrentPosition();
  };
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    
    // Filter courses by name (case insensitive)
    const filteredCourses = sampleCourses.filter(course => 
      course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.address.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    if (position) {
      // Add distance if position is available
      const coursesWithDistance = filteredCourses.map(course => {
        const distance = calculateDistance(
          position,
          { latitude: course.latitude, longitude: course.longitude }
        ) / 1609.34; // Convert meters to miles
        
        return {
          ...course,
          distance
        };
      });
      
      setCourses(coursesWithDistance);
    } else {
      setCourses(filteredCourses);
    }
  };
  
  const handleSelectCourse = (course: GolfCourse) => {
    setCurrentCourse(course);
    
    toast({
      title: "Course Selected",
      description: `You've selected ${course.name}`,
    });
    
    // Navigate to play page
    navigate("/play");
  };
  
  return (
    <div className="container max-w-md mx-auto pb-20 pt-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Find Golf Courses</h1>
        <Button 
          variant="outline" 
          size="icon" 
          onClick={handleRefresh}
          disabled={isLoading}
        >
          <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
        </Button>
      </div>
      
      <Card className="p-4">
        <form onSubmit={handleSearch} className="flex gap-2">
          <Input
            placeholder="Search courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-grow"
          />
          <Button type="submit" size="icon">
            <Search className="h-4 w-4" />
          </Button>
        </form>
      </Card>
      
      <div>
        <h2 className="text-xl font-medium mb-4">
          {position 
            ? "Nearby Courses" 
            : "Popular Courses"}
        </h2>
        <CourseList 
          courses={courses} 
          onSelectCourse={handleSelectCourse} 
        />
      </div>
    </div>
  );
};

export default CoursesPage;
