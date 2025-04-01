
import { useState } from "react";
import { useGolf } from "@/contexts/GolfContext";
import { User, Users, Award, Settings } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import ClubDistanceCustomizer from "./ClubDistanceCustomizer";

const SkillLevelSelector = () => {
  const { skillLevel, setSkillLevel } = useGolf();
  const [showCustomizer, setShowCustomizer] = useState(false);

  const skillLevels = [
    { 
      id: "beginner", 
      label: "Beginner", 
      icon: User, 
      description: "New to golf or play occasionally" 
    },
    { 
      id: "intermediate", 
      label: "Intermediate", 
      icon: Users, 
      description: "Regular player with developing skills" 
    },
    { 
      id: "pro", 
      label: "Pro", 
      icon: Award, 
      description: "Experienced player with advanced skills" 
    }
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Select Your Skill Level</span>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => setShowCustomizer(!showCustomizer)}
          >
            <Settings className="h-4 w-4 mr-1" />
            {showCustomizer ? "Hide Editor" : "Customize"}
          </Button>
        </CardTitle>
        <CardDescription>
          This helps us provide accurate club distance recommendations
        </CardDescription>
      </CardHeader>
      
      {showCustomizer ? (
        <CardContent>
          <ClubDistanceCustomizer onClose={() => setShowCustomizer(false)} />
        </CardContent>
      ) : (
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {skillLevels.map((level) => (
            <button
              key={level.id}
              onClick={() => setSkillLevel(level.id as any)}
              className={cn(
                "flex flex-col items-center justify-center p-4 rounded-md border transition-colors",
                skillLevel === level.id 
                  ? "border-primary bg-primary/5 text-primary" 
                  : "border-muted-foreground/20 hover:border-muted-foreground/40"
              )}
            >
              <level.icon className={cn(
                "h-8 w-8 mb-2",
                skillLevel === level.id ? "text-primary" : "text-muted-foreground"
              )} />
              <div>{level.label}</div>
              <div className="text-xs text-center mt-1 px-4 text-muted-foreground">
                {level.description}
              </div>
            </button>
          ))}
        </CardContent>
      )}
    </Card>
  );
};

export default SkillLevelSelector;
