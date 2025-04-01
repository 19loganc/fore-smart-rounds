
import { useState } from "react";
import { useGolf } from "@/contexts/GolfContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/components/ui/use-toast";
import { Settings, RefreshCw } from "lucide-react";
import SkillLevelSelector from "@/components/SkillLevelSelector";

const SettingsPage = () => {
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
      title: "Settings Saved",
      description: "Your custom club distances have been updated",
    });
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
    <div className="container max-w-md mx-auto pb-20 pt-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Settings</h1>
      </div>
      
      <SkillLevelSelector />
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Settings className="h-5 w-5 mr-2" />
            Custom Club Distances
          </CardTitle>
          <CardDescription>
            Adjust distances for your clubs based on your actual performance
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
            Reset to Defaults
          </Button>
          <Button onClick={saveCustomDistances}>
            Save Changes
          </Button>
        </CardFooter>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>App Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Location Services</div>
              <div className="text-sm text-muted-foreground">
                Enable precise location tracking
              </div>
            </div>
            <Switch defaultChecked />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Distance Units</div>
              <div className="text-sm text-muted-foreground">
                Show distances in yards
              </div>
            </div>
            <Switch defaultChecked />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Battery Saving Mode</div>
              <div className="text-sm text-muted-foreground">
                Reduce location updates to save battery
              </div>
            </div>
            <Switch />
          </div>
        </CardContent>
      </Card>
      
      <div className="text-center text-xs text-muted-foreground pt-4">
        Fore Golf App v1.0.0
      </div>
    </div>
  );
};

export default SettingsPage;
