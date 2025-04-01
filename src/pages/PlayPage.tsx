
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Flag, Map, ArrowRight, ArrowLeft, Users, ChevronDown, Check } from "lucide-react";
import { useGolf } from "@/contexts/GolfContext";
import { useLocation } from "@/hooks/useLocation";
import { useToast } from "@/components/ui/use-toast";
import { Position, Round } from "@/types";
import GolfMap from "@/components/GolfMap";
import HoleScoreTracker from "@/components/HoleScoreTracker";
import Logo from "@/components/Logo";
import { v4 as uuidv4 } from 'uuid';

// Default par values for golf holes
const DEFAULT_PARS = {
  1: 4, 2: 5, 3: 3, 4: 4, 5: 4, 6: 5, 7: 3, 8: 4, 9: 4,
  10: 4, 11: 3, 12: 5, 13: 4, 14: 4, 15: 3, 16: 4, 17: 5, 18: 4
};

const PlayPage = () => {
  const navigate = useNavigate();
  const { 
    currentCourse, 
    activeRound, 
    setActiveRound, 
    addRound, 
    updateRound 
  } = useGolf();
  const { position } = useLocation();
  const { toast } = useToast();
  
  const [currentHole, setCurrentHole] = useState(1);
  const [targetPosition, setTargetPosition] = useState<Position | null>(null);
  const [showFullMap, setShowFullMap] = useState(false);
  const [showHoleScore, setShowHoleScore] = useState(false);
  const [showControls, setShowControls] = useState(true);
  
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
  
  const handleHoleChange = (hole: string) => {
    setCurrentHole(parseInt(hole));
  };
  
  const handleScoreSubmit = (holeNumber: number, strokes: number) => {
    if (activeRound) {
      const updatedPlayers = activeRound.players.map(player => {
        if (player.id === 'self') {
          const updatedScores = { ...player.scores, [holeNumber]: strokes };
          
          // Calculate total score
          const totalScore = Object.values(updatedScores).reduce((sum, score) => sum + score, 0);
          
          return {
            ...player,
            scores: updatedScores,
            totalScore
          };
        }
        return player;
      });
      
      const updatedRound = {
        ...activeRound,
        players: updatedPlayers
      };
      
      setActiveRound(updatedRound);
      updateRound(updatedRound);
      
      toast({
        title: "Score Saved",
        description: `Hole ${holeNumber}: ${strokes} strokes`,
      });
      
      setShowHoleScore(false);
    }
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
  
  const previousHole = () => {
    if (currentHole > 1) {
      setCurrentHole(currentHole - 1);
    }
  };
  
  const nextHole = () => {
    if (activeRound && currentHole < (currentCourse?.holes || 18)) {
      setCurrentHole(currentHole + 1);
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
  
  const getCurrentHoleScore = () => {
    if (!activeRound) return null;
    
    const player = activeRound.players.find(p => p.id === 'self');
    if (!player) return null;
    
    return player.scores[currentHole];
  };
  
  // Get the par for the current hole (or use default)
  const getCurrentHolePar = () => {
    return DEFAULT_PARS[currentHole as keyof typeof DEFAULT_PARS] || 4;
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
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back
          </Button>
        </div>
        
        <GolfMap 
          position={position}
          targetPosition={targetPosition}
          onTargetSet={handleTargetSet}
          showSatellite={true}
          isFullscreen={true}
        />
      </div>
    );
  }
  
  if (showHoleScore) {
    return (
      <div className="container max-w-md mx-auto py-6 px-4">
        <HoleScoreTracker 
          holeNumber={currentHole}
          par={getCurrentHolePar()}
          onScoreSubmit={handleScoreSubmit}
          onCancel={() => setShowHoleScore(false)}
        />
      </div>
    );
  }
  
  return (
    <div className="container max-w-md mx-auto pb-20 pt-6 space-y-6">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <Logo size="sm" withText={false} />
          <div>
            <h1 className="text-2xl font-bold flex items-center">
              <span>Hole {currentHole}</span>
            </h1>
            {activeRound && (
              <span className="text-sm font-normal text-muted-foreground">
                {activeRound.courseName}
              </span>
            )}
          </div>
        </div>
        
        <Select value={currentHole.toString()} onValueChange={handleHoleChange}>
          <SelectTrigger className="w-[120px]">
            <SelectValue placeholder="Select hole" />
          </SelectTrigger>
          <SelectContent>
            {Array.from({length: currentCourse?.holes || 18}, (_, i) => i + 1).map(hole => (
              <SelectItem key={hole} value={hole.toString()}>
                Hole {hole}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg flex items-center justify-between">
            <div className="flex items-center">
              <Flag className="h-5 w-5 mr-2" />
              Hole {currentHole} • Par {getCurrentHolePar()}
            </div>
            {getCurrentHoleScore() && (
              <div className="text-primary font-bold">
                {getCurrentHoleScore()} strokes
              </div>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-2">
          <div 
            className="w-full h-40 bg-muted rounded-md relative overflow-hidden cursor-pointer"
            onClick={toggleFullMap}
          >
            {position ? (
              <GolfMap 
                position={position}
                targetPosition={targetPosition}
                showSatellite={true}
              />
            ) : (
              <div className="absolute inset-0 bg-accent/20 flex items-center justify-center">
                <p className="text-muted-foreground">Tap to open map</p>
              </div>
            )}
          </div>
          
          <div className="grid grid-cols-2 gap-2 mt-4">
            <Button
              variant="outline"
              onClick={toggleFullMap}
            >
              <Map className="h-4 w-4 mr-1" />
              View Map
            </Button>
            
            <Button
              variant={getCurrentHoleScore() ? "outline" : "default"}
              onClick={() => setShowHoleScore(true)}
            >
              <Flag className="h-4 w-4 mr-1" />
              {getCurrentHoleScore() ? "Update Score" : "Enter Score"}
            </Button>
          </div>
          
          <div className="flex justify-between mt-4">
            <Button
              variant="secondary"
              onClick={previousHole}
              disabled={currentHole <= 1}
            >
              <ArrowLeft className="h-4 w-4 mr-1" />
              Previous Hole
            </Button>
            
            <Button
              variant="secondary"
              onClick={nextHole}
            >
              {currentHole < (currentCourse?.holes || 18) 
                ? <>Next Hole <ArrowRight className="h-4 w-4 ml-1" /></>
                : <>Finish Round <Check className="h-4 w-4 ml-1" /></>
              }
            </Button>
          </div>
        </CardContent>
      </Card>
      
      {activeRound && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Scorecard</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse">
                <thead>
                  <tr>
                    <th className="px-2 py-1 text-left">Hole</th>
                    <th className="px-2 py-1 text-center">Par</th>
                    <th className="px-2 py-1 text-center">Score</th>
                  </tr>
                </thead>
                <tbody>
                  {Array.from({length: currentCourse?.holes || 18}, (_, i) => i + 1).map(hole => {
                    const player = activeRound.players.find(p => p.id === 'self');
                    const score = player?.scores[hole];
                    const par = DEFAULT_PARS[hole as keyof typeof DEFAULT_PARS] || 4;
                    
                    return (
                      <tr key={hole} className={hole === currentHole ? "bg-muted/50" : ""}>
                        <td className="px-2 py-1">{hole}</td>
                        <td className="px-2 py-1 text-center">{par}</td>
                        <td className="px-2 py-1 text-center">
                          {score ? (
                            <span className={
                              score < par ? "text-green-600" :
                              score === par ? "text-blue-600" : "text-red-600"
                            }>
                              {score}
                            </span>
                          ) : "-"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot>
                  <tr className="border-t">
                    <td className="px-2 py-1 font-medium">Total</td>
                    <td className="px-2 py-1 text-center font-medium">
                      {Object.values(DEFAULT_PARS).slice(0, currentCourse?.holes || 18).reduce((a, b) => a + b, 0)}
                    </td>
                    <td className="px-2 py-1 text-center font-medium">
                      {activeRound.players.find(p => p.id === 'self')?.totalScore || 0}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default PlayPage;
