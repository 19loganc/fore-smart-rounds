
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, Search, ChevronLeft, Navigation } from "lucide-react";
import CourseList from "@/components/CourseList";
import GolfMap from "@/components/GolfMap";
import Logo from "@/components/Logo";
import { useGolf } from "@/contexts/GolfContext";
import { useCourseLocator } from "@/hooks/useCourseLocator";
import { useLocation } from "@/hooks/useLocation";
import { GolfCourse } from "@/types";
import { useToast } from "@/components/ui/use-toast";

const CoursesPage = () => {
  const navigate = useNavigate();
  const { position, getCurrentPosition } = useLocation();
  const { setCurrentCourse } = useGolf();
  const { nearbyCourses, searchCourses, isSearching, getNearestCourse } = useCourseLocator();
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredCourses, setFilteredCourses] = useState<GolfCourse[]>([]);
  const [showFullMap, setShowFullMap] = useState(false);
  const { toast } = useToast();
  
  useEffect(() => {
    // Force a location update when page loads
    getCurrentPosition();
  }, []);
  
  useEffect(() => {
    setFilteredCourses(nearbyCourses);
  }, [nearbyCourses]);
  
  const handleSearch = () => {
    setFilteredCourses(searchCourses(searchQuery));
  };
  
  const handleCourseSelect = (course: GolfCourse) => {
    setCurrentCourse(course);
    navigate("/play");
  };

  const toggleFullMap = () => {
    setShowFullMap(!showFullMap);
  };
  
  const handleFindNearestCourse = () => {
    getCurrentPosition();
    
    const nearestCourse = getNearestCourse();
    if (nearestCourse) {
      setCurrentCourse(nearestCourse);
      toast({
        title: "Nearest Course Found",
        description: `Selected ${nearestCourse.name}`,
      });
      navigate("/play");
    } else {
      toast({
        title: "No Courses Found",
        description: "No golf courses were found near your location",
        variant: "destructive"
      });
    }
  };
  
  if (showFullMap && position) {
    return (
      <div className="relative h-screen">
        <div className="absolute top-2 left-2 z-50 flex gap-2">
          <Button 
            variant="secondary" 
            size="sm" 
            className="bg-background/80 backdrop-blur-sm"
            onClick={toggleFullMap}
          >
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back to List
          </Button>
        </div>
        
        <GolfMap 
          position={position}
          courses={nearbyCourses}
          onCourseSelect={handleCourseSelect}
          showSatellite={true}
          isFullscreen={true}
        />
      </div>
    );
  }
  
  return (
    <div className="container max-w-md mx-auto pb-20 pt-6 space-y-6">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center">
          <Button 
            variant="ghost" 
            size="sm" 
            className="mr-2 p-0 h-8 w-8" 
            onClick={() => navigate(-1)}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-2xl font-bold">Golf Courses</h1>
        </div>
        <Logo size="sm" withText={false} />
      </div>
      
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg flex items-center">
            <MapPin className="h-5 w-5 mr-2" />
            Find Nearby Courses
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 mb-4">
            <Input 
              placeholder="Search by name or location" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1"
            />
            <Button onClick={handleSearch}>
              <Search className="h-4 w-4" />
            </Button>
          </div>
          
          <Button 
            variant="default" 
            className="w-full mb-4 bg-[#0a5028] hover:bg-[#0a5028]/90" 
            onClick={handleFindNearestCourse}
          >
            <Navigation className="h-4 w-4 mr-2" />
            Find Nearest Course
          </Button>
          
          {position && (
            <>
              <GolfMap 
                position={position}
                courses={nearbyCourses.slice(0, 3)}
                onCourseSelect={handleCourseSelect}
              />
              <Button 
                variant="outline" 
                className="w-full mt-2" 
                onClick={toggleFullMap}
              >
                <MapPin className="h-4 w-4 mr-1" />
                View Full Map
              </Button>
            </>
          )}
        </CardContent>
      </Card>
      
      <div className="space-y-2">
        {isSearching ? (
          <div className="text-center py-4">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mx-auto mb-2"></div>
            <p className="text-sm text-muted-foreground">Finding courses near you...</p>
          </div>
        ) : (
          <CourseList 
            courses={filteredCourses} 
            onSelectCourse={handleCourseSelect}
          />
        )}
      </div>
    </div>
  );
};

export default CoursesPage;
