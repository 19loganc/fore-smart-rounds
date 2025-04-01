
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Flag, GolfBall, Map, Settings, Info } from "lucide-react";
import SkillLevelSelector from "@/components/SkillLevelSelector";
import ClubDistanceCard from "@/components/ClubDistanceCard";
import { useGolf } from "@/contexts/GolfContext";
import { useLocation } from "@/hooks/useLocation";
import { useToast } from "@/components/ui/use-toast";

const HomePage = () => {
  const navigate = useNavigate();
  const { rounds, activeRound } = useGolf();
  const { position } = useLocation();
  const { toast } = useToast();
  const [showContinueRound, setShowContinueRound] = useState(false);

  useEffect(() => {
    // Check if there's an active round to continue
    setShowContinueRound(!!activeRound && !activeRound.completed);
  }, [activeRound]);

  const startNewRound = () => {
    if (!position) {
      toast({
        title: "Location required",
        description: "Please enable location services to start a round",
        variant: "destructive"
      });
      return;
    }
    navigate("/courses");
  };

  const continueRound = () => {
    navigate("/play");
  };

  return (
    <div className="container max-w-md mx-auto pb-20 pt-6 space-y-6">
      <div className="flex items-center justify-center mb-6">
        <GolfBall className="h-8 w-8 text-primary mr-2" />
        <h1 className="text-3xl font-bold">Fore</h1>
      </div>

      {showContinueRound && (
        <Card className="border-primary/50 bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Info className="h-5 w-5 mr-2" />
              Active Round
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p>You have an active round at {activeRound?.courseName}</p>
          </CardContent>
          <CardFooter>
            <Button 
              className="w-full" 
              onClick={continueRound}
            >
              Continue Round
            </Button>
          </CardFooter>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Ready to Play?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button 
            className="w-full h-12 text-lg flex items-center gap-2"
            onClick={startNewRound}
          >
            <Flag className="h-5 w-5" />
            Start New Round
          </Button>
          
          <div className="grid grid-cols-2 gap-4">
            <Button 
              variant="outline" 
              className="h-12 flex items-center gap-2"
              onClick={() => navigate("/courses")}
            >
              <Map className="h-5 w-5" />
              Find Courses
            </Button>
            
            <Button 
              variant="outline" 
              className="h-12 flex items-center gap-2"
              onClick={() => navigate("/settings")}
            >
              <Settings className="h-5 w-5" />
              Settings
            </Button>
          </div>
        </CardContent>
        <CardFooter>
          <div className="text-sm text-muted-foreground">
            {rounds.length > 0 
              ? `You've played ${rounds.length} rounds`
              : "Start your first round today!"
            }
          </div>
        </CardFooter>
      </Card>
      
      <SkillLevelSelector />
      
      <ClubDistanceCard />
    </div>
  );
};

export default HomePage;
