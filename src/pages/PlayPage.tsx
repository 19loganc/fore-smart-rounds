
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Flag, Target, Menu, X, Users, ChevronDown, Check } from "lucide-react";
import { useGolf } from "@/contexts/GolfContext";
import { useLocation } from "@/hooks/useLocation";
import { useDistance } from "@/hooks/useDistance";
import { useToast } from "@/components/ui/use-toast";
import { Position, Round, Shot } from "@/types";
import GolfMap from "@/components/GolfMap";
import ClubDistanceCard from "@/components/ClubDistanceCard";
import ShotTracker from "@/components/ShotTracker";
import Logo from "@/components/Logo";
import { v4 as uuidv4 } from 'uuid';

const PlayPage = () => {
  const navigate = useNavigate();
  const { 
    currentCourse, 
    activeRound, 
    setActiveRound, 
    addRound, 
    updateRound 
  } = useGolf();
  const { position, startLocationTracking, stopLocationTracking } = useLocation();
  const { calculateDistanceInYards } = useDistance();
  const { toast } = useToast();
  
  const [currentHole, setCurrentHole] = useState(1);
  const [targetPosition, setTargetPosition] = useState<Position | null>(null);
  const [distanceToHole, setDistanceToHole] = useState<number | null>(null);
  const [isTracking, setIsTracking] = useState(false);
  const [shotStartPosition, setShotStartPosition] = useState<Position | null>(null);
  const [showFullMap, setShowFullMap] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const watchIdRef = useRef<number | null>(null);
  
  useEffect(() => {
    if (!activeRound && currentCourse) {
      const newRound: Round = {
        id: uuidv4(),
        courseId: currentCourse.id,
        courseName: currentCourse.name,
        date: Date.now(),
        players: [
          {
            id: 'self',
            name: 'You',
            scores: {},
            totalScore: 0
          }
        ],
        shots: [],
        completed: false
      };
      
      setActiveRound(newRound);
      addRound(newRound);
    } else if (!currentCourse && !activeRound) {
      toast({
        title: "No Course Selected",
        description: "Please select a golf course first",
        variant: "destructive"
      });
      navigate("/courses");
    }
  }, [currentCourse, activeRound]);
  
  useEffect(() => {
    if (position) {
      watchIdRef.current = startLocationTracking((newPosition) => {
        if (targetPosition) {
          const distance = calculateDistanceInYards(newPosition, targetPosition);
          setDistanceToHole(distance);
        }
      });
    }
    
    return () => {
      if (watchIdRef.current !== null) {
        stopLocationTracking(watchIdRef.current);
      }
    };
  }, [position, targetPosition]);
  
  const startShotTracking = () => {
    if (!position) {
      toast({
        title: "Location Required",
        description: "Please enable location services to track shots",
        variant: "destructive"
      });
      return;
    }
    
    toast({
      title: "Shot Tracking Started",
      description: "Take your shot and then save it",
    });
    
    setShotStartPosition(position);
    setIsTracking(true);
    setShowFullMap(false);
  };
  
  const saveShotData = (shot: Shot) => {
    if (activeRound) {
      const updatedRound = {
        ...activeRound,
        shots: [...activeRound.shots, shot]
      };
      
      setActiveRound(updatedRound);
      updateRound(updatedRound);
      
      toast({
        title: "Shot Saved",
        description: `${shot.distance} yard ${shot.clubUsed} recorded`,
      });
      
      setIsTracking(false);
      setShotStartPosition(null);
    }
  };
  
  const cancelShotTracking = () => {
    setIsTracking(false);
    setShotStartPosition(null);
  };
  
  const handleTargetSet = (newPosition: Position) => {
    setTargetPosition(newPosition);
    setShowFullMap(false);
    
    toast({
      title: "Target Set",
      description: "Your target position has been marked",
    });
  };
  
  const toggleFullMap = () => {
    setShowFullMap(!showFullMap);
  };
  
  const nextHole = () => {
    if (activeRound && currentHole < (currentCourse?.holes || 18)) {
      setCurrentHole(currentHole + 1);
      setTargetPosition(null);
      setDistanceToHole(null);
      
      toast({
        title: "Advancing to Next Hole",
        description: `Now on hole ${currentHole + 1}`,
      });
    } else {
      if (activeRound) {
        const updatedRound = {
          ...activeRound,
          completed: true
        };
        setActiveRound(updatedRound);
        updateRound(updatedRound);
        
        toast({
          title: "Round Completed",
          description: "Your round has been saved",
        });
        
        navigate("/stats");
      }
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
            <X className="h-4 w-4 mr-1" />
            Close Map
          </Button>
        </div>
        
        <GolfMap 
          position={position}
          targetPosition={targetPosition}
          onTargetSet={handleTargetSet}
          showSatellite={true}
          isFullscreen={true}
        />
        
        <div className="absolute bottom-20 left-0 right-0 flex justify-center">
          <Button 
            className="mx-auto shadow-lg"
            onClick={startShotTracking}
            disabled={isTracking}
          >
            <Target className="h-4 w-4 mr-1" />
            Track Shot
          </Button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="container max-w-md mx-auto pb-20 pt-6 space-y-6">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-2xl font-bold flex items-center">
          <span>Hole {currentHole}</span>
          {activeRound && (
            <span className="ml-2 text-sm font-normal text-muted-foreground">
              {activeRound.courseName}
            </span>
          )}
        </h1>
        <Logo size="sm" withText={false} />
      </div>
      
      {position && (
        <div 
          className="w-full h-32 bg-muted rounded-md relative overflow-hidden cursor-pointer"
          onClick={toggleFullMap}
        >
          <div className="absolute inset-0 bg-accent/20 flex items-center justify-center">
            {distanceToHole ? (
              <div className="text-center">
                <div className="text-3xl font-bold">{distanceToHole} yds</div>
                <div className="text-sm">to target</div>
              </div>
            ) : (
              <p className="text-muted-foreground">Tap to open map</p>
            )}
          </div>
          <Button 
            variant="secondary" 
            size="sm" 
            className="absolute bottom-2 right-2 bg-background/80 backdrop-blur-sm"
          >
            <Flag className="h-3 w-3 mr-1" />
            View Full Map
          </Button>
        </div>
      )}
      
      {showControls && (
        <Card>
          <CardContent className="p-4 space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant={targetPosition ? "outline" : "default"}
                onClick={toggleFullMap}
              >
                <Flag className="h-4 w-4 mr-1" />
                {targetPosition ? "Update Target" : "Set Target"}
              </Button>
              
              <Button
                variant={isTracking ? "outline" : "default"}
                onClick={startShotTracking}
                disabled={isTracking}
              >
                <Target className="h-4 w-4 mr-1" />
                Track Shot
              </Button>
            </div>
            
            <Button
              variant="secondary"
              className="w-full"
              onClick={nextHole}
            >
              {currentHole < (currentCourse?.holes || 18) 
                ? "Next Hole" 
                : "Finish Round"
              }
            </Button>
          </CardContent>
        </Card>
      )}
      
      {distanceToHole && (
        <ClubDistanceCard targetDistance={distanceToHole} />
      )}
      
      {isTracking && position && shotStartPosition && (
        <ShotTracker
          holeNumber={currentHole}
          startPosition={shotStartPosition}
          endPosition={position}
          onShotComplete={saveShotData}
          onCancel={cancelShotTracking}
        />
      )}
    </div>
  );
};

export default PlayPage;
