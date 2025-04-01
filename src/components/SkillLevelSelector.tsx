
import { useGolf } from "@/contexts/GolfContext";
import { User, Users, Award } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const SkillLevelSelector = () => {
  const { skillLevel, setSkillLevel } = useGolf();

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
        <CardTitle>Select Your Skill Level</CardTitle>
        <CardDescription>
          This helps us provide accurate club distance recommendations
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {skillLevels.map((level) => (
          <button
            key={level.id}
            onClick={() => setSkillLevel(level.id as any)}
            className={cn(
              "skill-button",
              skillLevel === level.id ? "active" : ""
            )}
          >
            <level.icon className="h-8 w-8" />
            <div>{level.label}</div>
            <div className="text-xs text-center mt-1 px-4">
              {level.description}
            </div>
          </button>
        ))}
      </CardContent>
    </Card>
  );
};

export default SkillLevelSelector;
