
import { useEffect, useRef, useState } from "react";
import { MapPin, Navigation, Flag, Search, ZoomIn, ZoomOut } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GolfCourse, Position } from "@/types";
import { useToast } from "@/components/ui/use-toast";
import { initializeMapKit } from "@/utils/mapkit-integration";

interface GolfMapProps {
  position: Position | null;
  targetPosition?: Position | null;
  courses?: GolfCourse[];
  onCourseSelect?: (course: GolfCourse) => void;
  onTargetSet?: (position: Position) => void;
  showSatellite?: boolean;
  isFullscreen?: boolean;
}

const GolfMap = ({
  position,
  targetPosition,
  courses = [],
  onCourseSelect,
  onTargetSet,
  showSatellite = false,
  isFullscreen = false
}: GolfMapProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [mapReady, setMapReady] = useState(false);
  const { toast } = useToast();
  
  useEffect(() => {
    // Initialize MapKit
    initializeMapKit();
    
    // Listen for MapKit load event
    const handleMapKitLoaded = () => {
      setMapReady(true);
      setIsLoading(false);
      console.log("Map is ready to render");
    };
    
    window.addEventListener('mapkit-loaded', handleMapKitLoaded);
    
    // Fallback loading timer (for demo purposes)
    const timer = setTimeout(() => {
      if (!mapReady) {
        console.log("MapKit load timed out, continuing anyway");
        setIsLoading(false);
      }
    }, 2000);
    
    return () => {
      window.removeEventListener('mapkit-loaded', handleMapKitLoaded);
      clearTimeout(timer);
    };
  }, []);
  
  useEffect(() => {
    if (mapReady && position && mapRef.current) {
      // This would actually initialize a map using MapKit in a real implementation
      console.log("Rendering map at position:", position);
      
      // Add course markers
      if (courses.length > 0) {
        console.log("Adding course markers:", courses);
      }
    }
  }, [mapReady, position, courses]);
  
  const handleCourseSelect = (course: GolfCourse) => {
    if (onCourseSelect) {
      onCourseSelect(course);
      toast({
        title: "Course Selected",
        description: `Selected ${course.name}`,
      });
    }
  };
  
  const handleSetTarget = () => {
    if (position && onTargetSet) {
      onTargetSet(position);
      toast({
        title: "Target Set",
        description: "Your target position has been marked",
      });
    }
  };
  
  const handleSearch = () => {
    if (searchQuery.trim()) {
      toast({
        title: "Searching Courses",
        description: `Searching for "${searchQuery}"`,
      });
    }
  };
  
  const handleZoomIn = () => {
    toast({
      title: "Zoomed In",
      description: "Map zoomed in",
    });
  };
  
  const handleZoomOut = () => {
    toast({
      title: "Zoomed Out",
      description: "Map zoomed out",
    });
  };
  
  const handleRecenter = () => {
    toast({
      title: "Map Recentered",
      description: "Map centered on your location",
    });
  };
  
  return (
    <Card className={`w-full ${isFullscreen ? 'h-[80vh] fixed inset-0 z-50 m-0 rounded-none' : 'h-[300px]'}`}>
      {!isFullscreen && (
        <CardHeader className="p-4">
          <CardTitle className="text-lg flex items-center">
            <MapPin className="h-5 w-5 mr-2" />
            Golf Course Map
          </CardTitle>
          
          <div className="flex gap-2 mt-2">
            <Input 
              placeholder="Search courses..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1"
            />
            <Button size="sm" onClick={handleSearch}>
              <Search className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
      )}
      
      <CardContent className={`${isFullscreen ? 'p-0 h-full' : 'p-0 relative'}`}>
        {isLoading ? (
          <div className="h-full flex items-center justify-center bg-muted/50">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
              <p className="text-sm text-muted-foreground">Loading map...</p>
            </div>
          </div>
        ) : (
          <div 
            ref={mapRef} 
            className={`h-full w-full bg-accent/20 relative ${showSatellite ? 'bg-[url("/satellite-map-bg.jpg")] bg-cover bg-center' : ''}`}
            style={{
              backgroundImage: showSatellite ? 'url("/satellite-map-bg.jpg")' : '',
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            {/* User position marker */}
            {position && (
              <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="h-6 w-6 bg-primary/80 rounded-full border-2 border-white shadow-lg flex items-center justify-center">
                  <div className="h-2 w-2 bg-white rounded-full"></div>
                </div>
              </div>
            )}
            
            {/* Map placeholder message */}
            {!position && (
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-muted-foreground">Location services required</p>
              </div>
            )}
            
            {/* Map controls */}
            <div className="absolute top-2 right-2 flex flex-col gap-2">
              <Button size="icon" variant="secondary" onClick={handleZoomIn} className="bg-background/80 backdrop-blur-sm">
                <ZoomIn className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="secondary" onClick={handleZoomOut} className="bg-background/80 backdrop-blur-sm">
                <ZoomOut className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="secondary" onClick={handleRecenter} className="bg-background/80 backdrop-blur-sm">
                <Navigation className="h-4 w-4" />
              </Button>
            </div>
            
            {/* Course markers would be displayed here with MapKit */}
            {courses.length > 0 && (
              <div className="absolute bottom-2 left-2 right-2 bg-background/80 p-2 rounded-md backdrop-blur-sm">
                <p className="text-xs font-medium mb-1">Nearby Courses ({courses.length})</p>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {courses.map(course => (
                    <Button 
                      key={course.id} 
                      variant="outline" 
                      size="sm"
                      className="whitespace-nowrap text-xs bg-background/80"
                      onClick={() => handleCourseSelect(course)}
                    >
                      {course.name}
                    </Button>
                  ))}
                </div>
              </div>
            )}
            
            {isFullscreen && onTargetSet && (
              <div className="absolute bottom-16 left-1/2 -translate-x-1/2">
                <Button onClick={handleSetTarget} className="shadow-lg">
                  <Flag className="h-4 w-4 mr-1" />
                  Set Target
                </Button>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default GolfMap;
