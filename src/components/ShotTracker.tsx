
import { useState } from "react";
import { Club, Position, Shot } from "@/types";
import { useGolf } from "@/contexts/GolfContext";
import { useDistance } from "@/hooks/useDistance";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Flag, Check, X } from "lucide-react";
import { v4 as uuidv4 } from 'uuid';

interface ShotTrackerProps {
  holeNumber: number;
  startPosition: Position;
  endPosition: Position;
  onShotComplete: (shot: Shot) => void;
  onCancel: () => void;
}

const ShotTracker = ({ 
  holeNumber, 
  startPosition, 
  endPosition, 
  onShotComplete, 
  onCancel 
}: ShotTrackerProps) => {
  const { clubs, skillLevel } = useGolf();
  const { calculateDistanceInYards } = useDistance();
  const [selectedClub, setSelectedClub] = useState<string>(clubs[0].name);
  const [accuracy, setAccuracy] = useState<Shot['accuracy']>('good');
  
  const distance = calculateDistanceInYards(startPosition, endPosition);
  
  const handleSubmit = () => {
    const newShot: Shot = {
      id: uuidv4(),
      clubUsed: selectedClub,
      distance,
      accuracy,
      timestamp: Date.now(),
      holeNumber
    };
    
    onShotComplete(newShot);
  };
  
  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Flag className="h-5 w-5" />
          Track Shot - Hole {holeNumber}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center">
          <div className="text-3xl font-bold">{distance} yards</div>
          <div className="text-sm text-muted-foreground">Shot Distance</div>
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium">Club Used</label>
          <Select value={selectedClub} onValueChange={setSelectedClub}>
            <SelectTrigger>
              <SelectValue placeholder="Select club" />
            </SelectTrigger>
            <SelectContent>
              {clubs.map(club => (
                <SelectItem key={club.name} value={club.name}>
                  {club.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium">Shot Accuracy</label>
          <div className="grid grid-cols-4 gap-2">
            {(['excellent', 'good', 'fair', 'poor'] as const).map((level) => (
              <button
                key={level}
                className={`p-2 rounded-md text-center text-sm ${
                  accuracy === level 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-muted hover:bg-muted/80'
                }`}
                onClick={() => setAccuracy(level)}
              >
                {level.charAt(0).toUpperCase() + level.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={onCancel}>
          <X className="h-4 w-4 mr-1" />
          Cancel
        </Button>
        <Button onClick={handleSubmit}>
          <Check className="h-4 w-4 mr-1" />
          Save Shot
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ShotTracker;
