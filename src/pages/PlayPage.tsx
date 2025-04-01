
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Flag, LocateFixed, GolfBall, Save, Users } from "lucide-react";
import { useGolf } from "@/contexts/GolfContext";
import { useLocation } from "@/hooks/useLocation";
import { useDistance } from "@/hooks/useDistance";
import { useToast } from "@/components/ui/use-toast";
import { Position, Round, Shot } from "@/types";
import ClubDistanceCard from "@/components/ClubDistanceCard";
import ShotTracker from "@/components/ShotTracker";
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
  const watchIdRef = useRef<number | null>(null);
  
  // Initialize the round
  useEffect(() => {
    if (!activeRound && currentCourse) {
      // Create a new round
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
      // No course selected and no active round
      toast({
        title: "No Course Selected",
        description: "Please select a golf course first",
        variant: "destructive"
      });
      navigate("/courses");
    }
  }, [currentCourse, activeRound]);
  
  // Setup location tracking
  useEffect(() => {
    if (position) {
      // Start tracking when component mounts
      watchIdRef.current = startLocationTracking((newPosition) => {
        // Update distance to hole if we have a target
        if (targetPosition) {
          const distance = calculateDistanceInYards(newPosition, targetPosition);
          setDistanceToHole(distance);
        }
      });
    }
    
    // Cleanup function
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
  };
  
  const saveShotData = (shot: Shot) => {
    if (activeRound) {
      // Add shot to the round
      const updatedRound = {
        ...activeRound,
        shots: [...activeRound.shots, shot]
      };
      
      // Update round
      setActiveRound(updatedRound);
      updateRound(updatedRound);
      
      toast({
        title: "Shot Saved",
        description: `${shot.distance} yard ${shot.clubUsed} recorded`,
      });
      
      // Reset
      setIsTracking(false);
      setShotStartPosition(null);
    }
  };
  
  const cancelShotTracking = () => {
    setIsTracking(false);
    setShotStartPosition(null);
  };
  
  const setHoleTargetPosition = () => {
    if (!position) {
      toast({
        title: "Location Required",
        description: "Please enable location services to set the hole position",
        variant: "destructive"
      });
      return;
    }
    
    setTargetPosition(position);
    toast({
      title: "Hole Position Set",
      description: "Flag position has been marked",
    });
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
      // Finish round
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
        
        navigate("/leaderboard");
      }
    }
  };
  
  return (
    <div className="container max-w-md mx-auto pb-20 pt-6 space-y-6">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-2xl font-bold">Playing Round</h1>
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate("/leaderboard")}
        >
          <Users className="h-4 w-4 mr-1" />
          Scores
        </Button>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Hole {currentHole}</CardTitle>
          {activeRound && (
            <div className="text-sm text-muted-foreground">
              {activeRound.courseName}
            </div>
          )}
        </CardHeader>
        <CardContent className="space-y-4">
          {distanceToHole && (
            <div className="text-center py-4">
              <div className="text-4xl font-bold">{distanceToHole} yds</div>
              <div className="text-sm text-muted-foreground">to hole</div>
            </div>
          )}
          
          <div className="flex gap-2">
            <Button
              variant={targetPosition ? "outline" : "default"}
              className="flex-1"
              onClick={setHoleTargetPosition}
            >
              <Flag className="h-4 w-4 mr-1" />
              {targetPosition ? "Update Flag" : "Set Flag"}
            </Button>
            
            <Button
              variant={isTracking ? "outline" : "default"}
              className="flex-1"
              onClick={startShotTracking}
              disabled={isTracking}
            >
              <LocateFixed className="h-4 w-4 mr-1" />
              Track Shot
            </Button>
          </div>
        </CardContent>
        <CardFooter>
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
        </CardFooter>
      </Card>
      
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
