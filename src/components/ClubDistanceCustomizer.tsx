
import { useState } from "react";
import { useGolf } from "@/contexts/GolfContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/components/ui/use-toast";
import { RefreshCw, Save } from "lucide-react";

interface ClubDistanceCustomizerProps {
  onClose?: () => void;
}

const ClubDistanceCustomizer = ({ onClose }: ClubDistanceCustomizerProps) => {
  const { clubs, updateClubDistance, resetClubDistances, skillLevel } = useGolf();
  const { toast } = useToast();
  const [editedClubs, setEditedClubs] = useState(clubs);
  
  const handleClubDistanceChange = (clubName: string, value: string) => {
    const distance = parseInt(value) || 0;
    
    setEditedClubs(prev => 
      prev.map(club => 
        club.name === clubName 
          ? { ...club, customDistance: distance } 
          : club
      )
    );
  };
  
  const saveCustomDistances = () => {
    editedClubs.forEach(club => {
      if (club.customDistance !== undefined) {
        updateClubDistance(club.name, club.customDistance);
      }
    });
    
    toast({
      title: "Custom Distances Saved",
      description: "Your club distances have been updated",
    });
    
    if (onClose) onClose();
  };
  
  const handleResetDistances = () => {
    resetClubDistances();
    setEditedClubs(clubs); // Reset the edited state as well
    
    toast({
      title: "Distances Reset",
      description: "Club distances have been reset to defaults",
    });
  };
  
  // Group clubs by type
  const woodClubs = editedClubs.filter(club => club.type === 'wood');
  const ironClubs = editedClubs.filter(club => club.type === 'iron');
  const wedgeClubs = editedClubs.filter(club => club.type === 'wedge');
  const putterClubs = editedClubs.filter(club => club.type === 'putter');
  
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Customize Club Distances</CardTitle>
        <CardDescription>
          Fine-tune distances for each of your clubs
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Woods */}
        <div className="space-y-3">
          <h3 className="font-medium">Woods</h3>
          <Separator />
          {woodClubs.map(club => (
            <div key={club.name} className="flex items-center justify-between">
              <label htmlFor={club.name} className="text-sm">
                {club.name}
              </label>
              <div className="flex items-center space-x-2">
                <Input
                  id={club.name}
                  type="number"
                  className="w-20"
                  placeholder={club.distances[skillLevel].toString()}
                  value={club.customDistance !== undefined ? club.customDistance : ''}
                  onChange={e => handleClubDistanceChange(club.name, e.target.value)}
                />
                <span className="text-xs text-muted-foreground">yds</span>
              </div>
            </div>
          ))}
        </div>
        
        {/* Irons */}
        <div className="space-y-3">
          <h3 className="font-medium">Irons</h3>
          <Separator />
          {ironClubs.map(club => (
            <div key={club.name} className="flex items-center justify-between">
              <label htmlFor={club.name} className="text-sm">
                {club.name}
              </label>
              <div className="flex items-center space-x-2">
                <Input
                  id={club.name}
                  type="number"
                  className="w-20"
                  placeholder={club.distances[skillLevel].toString()}
                  value={club.customDistance !== undefined ? club.customDistance : ''}
                  onChange={e => handleClubDistanceChange(club.name, e.target.value)}
                />
                <span className="text-xs text-muted-foreground">yds</span>
              </div>
            </div>
          ))}
        </div>
        
        {/* Wedges */}
        <div className="space-y-3">
          <h3 className="font-medium">Wedges</h3>
          <Separator />
          {wedgeClubs.map(club => (
            <div key={club.name} className="flex items-center justify-between">
              <label htmlFor={club.name} className="text-sm">
                {club.name}
              </label>
              <div className="flex items-center space-x-2">
                <Input
                  id={club.name}
                  type="number"
                  className="w-20"
                  placeholder={club.distances[skillLevel].toString()}
                  value={club.customDistance !== undefined ? club.customDistance : ''}
                  onChange={e => handleClubDistanceChange(club.name, e.target.value)}
                />
                <span className="text-xs text-muted-foreground">yds</span>
              </div>
            </div>
          ))}
        </div>
        
        {/* Putter */}
        <div className="space-y-3">
          <h3 className="font-medium">Putter</h3>
          <Separator />
          {putterClubs.map(club => (
            <div key={club.name} className="flex items-center justify-between">
              <label htmlFor={club.name} className="text-sm">
                {club.name}
              </label>
              <div className="flex items-center space-x-2">
                <Input
                  id={club.name}
                  type="number"
                  className="w-20"
                  placeholder={club.distances[skillLevel].toString()}
                  value={club.customDistance !== undefined ? club.customDistance : ''}
                  onChange={e => handleClubDistanceChange(club.name, e.target.value)}
                />
                <span className="text-xs text-muted-foreground">yds</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button 
          variant="outline" 
          onClick={handleResetDistances}
          className="flex items-center"
        >
          <RefreshCw className="h-4 w-4 mr-1" />
          Reset
        </Button>
        <Button 
          onClick={saveCustomDistances}
          className="flex items-center"
        >
          <Save className="h-4 w-4 mr-1" />
          Save Changes
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ClubDistanceCustomizer;
