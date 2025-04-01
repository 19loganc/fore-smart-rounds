
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useGolf } from "@/contexts/GolfContext";

interface ClubDistanceCardProps {
  targetDistance?: number;
}

const ClubDistanceCard = ({ targetDistance }: ClubDistanceCardProps) => {
  const { clubs, skillLevel } = useGolf();
  
  // Sort clubs by distance
  const sortedClubs = [...clubs].sort((a, b) => {
    const distanceA = a.customDistance !== undefined 
      ? a.customDistance 
      : a.distances[skillLevel];
    
    const distanceB = b.customDistance !== undefined 
      ? b.customDistance 
      : b.distances[skillLevel];
    
    return distanceB - distanceA;
  });

  let recommendedClub = null;
  if (targetDistance) {
    // Find the best club for the target distance
    recommendedClub = sortedClubs.reduce((best, club) => {
      const clubDistance = club.customDistance !== undefined 
        ? club.customDistance 
        : club.distances[skillLevel];
      
      const currentDiff = Math.abs(clubDistance - targetDistance);
      const bestDiff = Math.abs(
        (best?.customDistance !== undefined ? best.customDistance : best?.distances[skillLevel]) - 
        targetDistance
      );
      
      return currentDiff < bestDiff ? club : best;
    }, sortedClubs[0]);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {targetDistance 
            ? `Recommended Club for ${targetDistance} yards` 
            : "Your Club Distances"}
        </CardTitle>
        <CardDescription>
          {targetDistance 
            ? "Based on your skill level and customizations" 
            : `Distances shown for ${skillLevel} level`}
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-2">
        {targetDistance && recommendedClub && (
          <div className="bg-primary/10 p-4 rounded-md mb-4 flex justify-between items-center">
            <div>
              <div className="text-xl font-bold">{recommendedClub.name}</div>
              <div className="text-sm text-muted-foreground">
                Carries approximately {recommendedClub.customDistance || recommendedClub.distances[skillLevel]} yards
              </div>
            </div>
            <div className="text-3xl font-bold text-primary">
              {recommendedClub.customDistance || recommendedClub.distances[skillLevel]} yds
            </div>
          </div>
        )}
        
        <div className="space-y-1">
          {sortedClubs.map((club) => {
            const distance = club.customDistance !== undefined 
              ? club.customDistance 
              : club.distances[skillLevel];
            
            const isRecommended = recommendedClub?.name === club.name;
            
            return (
              <div 
                key={club.name}
                className={`flex justify-between items-center p-2 rounded ${
                  isRecommended ? "bg-primary text-primary-foreground" : "hover:bg-muted"
                }`}
              >
                <span className="font-medium">{club.name}</span>
                <span className="font-bold">{distance} yds</span>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export default ClubDistanceCard;
