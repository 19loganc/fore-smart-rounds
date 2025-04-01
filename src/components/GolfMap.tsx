
import { useEffect, useRef, useState } from "react";
import { MapPin, Navigation, Flag, Search, ZoomIn, ZoomOut } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GolfCourse, Position } from "@/types";
import { useToast } from "@/components/ui/use-toast";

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
  const { toast } = useToast();
  
  useEffect(() => {
    // This would be replaced with actual MapKit integration
    // Here we're just simulating map loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);
  
  // Helper to simulate map interactions - in reality would integrate with MapKit API
  const simulateMapInteraction = (action: string, data?: any) => {
    console.log(`Map action: ${action}`, data);
    toast({
      title: `Map ${action}`,
      description: `${action} was successful`,
    });
  };
  
  const handleCourseSelect = (course: GolfCourse) => {
    if (onCourseSelect) {
      onCourseSelect(course);
    }
  };
  
  const handleSetTarget = () => {
    if (position && onTargetSet) {
      onTargetSet(position);
    }
  };
  
  const handleSearch = () => {
    if (searchQuery.trim()) {
      simulateMapInteraction('search', searchQuery);
    }
  };
  
  const handleZoomIn = () => simulateMapInteraction('zoom in');
  const handleZoomOut = () => simulateMapInteraction('zoom out');
  const handleRecenter = () => simulateMapInteraction('recenter');
  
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
          >
            {/* Map placeholder - would be replaced with actual MapKit integration */}
            {!position && (
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-muted-foreground">Location services required</p>
              </div>
            )}
            
            {/* Map controls */}
            <div className="absolute top-2 right-2 flex flex-col gap-2">
              <Button size="icon" variant="secondary" onClick={handleZoomIn}>
                <ZoomIn className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="secondary" onClick={handleZoomOut}>
                <ZoomOut className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="secondary" onClick={handleRecenter}>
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
                      className="whitespace-nowrap text-xs"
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
                <Button onClick={handleSetTarget}>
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
