
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Minus, Check, Flag } from "lucide-react";

interface HoleScoreTrackerProps {
  holeNumber: number;
  par: number;
  onScoreSubmit: (holeNumber: number, strokes: number) => void;
  onCancel: () => void;
}

const HoleScoreTracker = ({
  holeNumber,
  par,
  onScoreSubmit,
  onCancel
}: HoleScoreTrackerProps) => {
  const [strokes, setStrokes] = useState(par);
  
  const incrementStrokes = () => {
    setStrokes(prev => prev + 1);
  };
  
  const decrementStrokes = () => {
    setStrokes(prev => Math.max(1, prev - 1));
  };
  
  const handleSubmit = () => {
    onScoreSubmit(holeNumber, strokes);
  };
  
  const getScoreName = (score: number): string => {
    const diff = score - par;
    
    if (diff === -3) return "Albatross";
    if (diff === -2) return "Eagle";
    if (diff === -1) return "Birdie";
    if (diff === 0) return "Par";
    if (diff === 1) return "Bogey";
    if (diff === 2) return "Double Bogey";
    if (diff === 3) return "Triple Bogey";
    if (diff > 3) return `+${diff}`;
    
    return "";
  };
  
  const getScoreClass = (score: number): string => {
    const diff = score - par;
    
    if (diff < 0) return "text-green-600";
    if (diff === 0) return "text-blue-600";
    if (diff > 0) return "text-red-600";
    
    return "";
  };
  
  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center">
            <Flag className="h-5 w-5 mr-2" />
            Hole {holeNumber}
          </div>
          <div className="text-sm text-muted-foreground">
            Par {par}
          </div>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="text-center">
        <div className="flex items-center justify-center gap-4 mb-4">
          <Button 
            variant="outline" 
            size="icon"
            onClick={decrementStrokes}
            disabled={strokes <= 1}
          >
            <Minus className="h-4 w-4" />
          </Button>
          
          <div className="text-5xl font-bold">
            {strokes}
          </div>
          
          <Button 
            variant="outline" 
            size="icon"
            onClick={incrementStrokes}
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        
        <div className={`text-lg font-medium ${getScoreClass(strokes)}`}>
          {getScoreName(strokes)}
        </div>
        
        <div className="text-sm text-muted-foreground mt-1">
          {strokes === 1 
            ? "Hole in one! 🎉" 
            : `${strokes} strokes on this hole`
          }
        </div>
      </CardContent>
      
      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button onClick={handleSubmit}>
          <Check className="h-4 w-4 mr-1" />
          Save Score
        </Button>
      </CardFooter>
    </Card>
  );
};

export default HoleScoreTracker;
