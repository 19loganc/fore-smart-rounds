
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useGolf } from "@/contexts/GolfContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatDistance } from "date-fns";
import { Flag, Trophy, ChevronRight, BarChart3, TrendingUp } from "lucide-react";
import { Round, Shot } from "@/types";
import Logo from "@/components/Logo";

const StatsPage = () => {
  const navigate = useNavigate();
  const { rounds } = useGolf();
  const [selectedRound, setSelectedRound] = useState<Round | null>(null);
  
  useEffect(() => {
    // Select the most recent round by default
    if (rounds.length > 0 && !selectedRound) {
      const sortedRounds = [...rounds].sort((a, b) => b.date - a.date);
      setSelectedRound(sortedRounds[0]);
    }
  }, [rounds]);
  
  const getShotStatistics = (shots: Shot[]) => {
    if (shots.length === 0) return { totalDistance: 0, averageDistance: 0, accuracyRate: 0 };
    
    const totalDistance = shots.reduce((sum, shot) => sum + shot.distance, 0);
    const averageDistance = Math.round(totalDistance / shots.length);
    
    const goodShots = shots.filter(shot => 
      shot.accuracy === 'excellent' || shot.accuracy === 'good'
    ).length;
    
    const accuracyRate = Math.round((goodShots / shots.length) * 100);
    
    return { totalDistance, averageDistance, accuracyRate };
  };
  
  const getMostUsedClub = (shots: Shot[]) => {
    if (shots.length === 0) return null;
    
    const clubCounts: Record<string, number> = {};
    
    shots.forEach(shot => {
      clubCounts[shot.clubUsed] = (clubCounts[shot.clubUsed] || 0) + 1;
    });
    
    let mostUsedClub = '';
    let highestCount = 0;
    
    Object.entries(clubCounts).forEach(([club, count]) => {
      if (count > highestCount) {
        mostUsedClub = club;
        highestCount = count;
      }
    });
    
    return { club: mostUsedClub, count: highestCount };
  };

  const getTotalShots = () => {
    return rounds.reduce((total, round) => total + round.shots.length, 0);
  };

  const getAverageAccuracy = () => {
    const allShots = rounds.flatMap(round => round.shots);
    if (allShots.length === 0) return 0;
    
    const goodShots = allShots.filter(shot => 
      shot.accuracy === 'excellent' || shot.accuracy === 'good'
    ).length;
    
    return Math.round((goodShots / allShots.length) * 100);
  };
  
  return (
    <div className="container max-w-md mx-auto pb-20 pt-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Stats</h1>
        <Logo size="sm" withText={false} />
      </div>
      
      <Tabs defaultValue="overview">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="rounds">Rounds</TabsTrigger>
          <TabsTrigger value="clubs">Clubs</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-4 mt-4">
          {rounds.length === 0 ? (
            <Card>
              <CardContent className="pt-6 text-center">
                <p className="text-muted-foreground">
                  You haven't played any rounds yet.
                </p>
                <Button 
                  className="mt-4"
                  onClick={() => navigate("/courses")}
                >
                  Start a Round
                </Button>
              </CardContent>
            </Card>
          ) : (
            <>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center">
                    <Trophy className="h-5 w-5 mr-2 text-yellow-500" />
                    Your Performance
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="bg-muted rounded-md p-3">
                      <div className="text-2xl font-bold">{rounds.length}</div>
                      <div className="text-xs text-muted-foreground">
                        Total Rounds
                      </div>
                    </div>
                    <div className="bg-muted rounded-md p-3">
                      <div className="text-2xl font-bold">
                        {getTotalShots()}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Total Shots
                      </div>
                    </div>
                    <div className="bg-muted rounded-md p-3">
                      <div className="text-2xl font-bold">
                        {rounds.filter(r => r.completed).length}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Completed
                      </div>
                    </div>
                    <div className="bg-muted rounded-md p-3">
                      <div className="text-2xl font-bold">
                        {getAverageAccuracy()}%
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Accuracy
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <h3 className="text-sm font-medium mb-2">Progress Trend</h3>
                    <div className="h-32 w-full bg-muted rounded-md flex items-center justify-center">
                      <div className="flex items-center text-primary">
                        <TrendingUp className="h-5 w-5 mr-1" />
                        <span className="text-sm">Progress visualization</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </TabsContent>
        
        <TabsContent value="rounds" className="space-y-4 mt-4">
          {rounds.length === 0 ? (
            <Card>
              <CardContent className="pt-6 text-center">
                <p className="text-muted-foreground">
                  You haven't played any rounds yet.
                </p>
              </CardContent>
            </Card>
          ) : (
            <>
              {rounds.map((round) => {
                const dateFormatted = formatDistance(
                  new Date(round.date),
                  new Date(),
                  { addSuffix: true }
                );
                
                return (
                  <Card 
                    key={round.id}
                    className={`hover:shadow-md transition-shadow cursor-pointer ${
                      selectedRound?.id === round.id ? 'border-primary' : ''
                    }`}
                    onClick={() => setSelectedRound(round)}
                  >
                    <CardContent className="p-4 flex justify-between items-center">
                      <div>
                        <h3 className="font-medium">{round.courseName}</h3>
                        <p className="text-sm text-muted-foreground">
                          {dateFormatted}
                        </p>
                        <div className="flex items-center mt-1 text-sm">
                          <Flag className="h-3.5 w-3.5 mr-1" />
                          {round.completed ? "Completed" : "In progress"}
                        </div>
                      </div>
                      <ChevronRight className="h-5 w-5 text-muted-foreground" />
                    </CardContent>
                  </Card>
                );
              })}
            </>
          )}
        </TabsContent>
        
        <TabsContent value="clubs" className="space-y-4 mt-4">
          {rounds.length === 0 ? (
            <Card>
              <CardContent className="pt-6 text-center">
                <p className="text-muted-foreground">
                  Play a round to see your club statistics.
                </p>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Club Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {selectedRound && selectedRound.shots.length > 0 ? (
                    <>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <div className="text-sm text-muted-foreground">
                            Most Used Club
                          </div>
                          <div className="font-bold">
                            {getMostUsedClub(selectedRound.shots)?.club || "N/A"}
                          </div>
                        </div>
                        
                        <div className="space-y-1">
                          <div className="text-sm text-muted-foreground">
                            Average Distance
                          </div>
                          <div className="font-bold">
                            {getShotStatistics(selectedRound.shots).averageDistance} yds
                          </div>
                        </div>
                      </div>
                      
                      <h3 className="text-sm font-medium mt-4 mb-2">Club Usage</h3>
                      <div className="space-y-2">
                        {/* Simplified club usage chart */}
                        <div className="bg-muted h-24 rounded-md flex items-center justify-center">
                          <p className="text-sm text-muted-foreground">Club usage chart</p>
                        </div>
                      </div>
                    </>
                  ) : (
                    <p className="text-center text-muted-foreground py-4">
                      Select a round to see club statistics
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default StatsPage;
