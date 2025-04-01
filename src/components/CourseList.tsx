
import { Link } from "react-router-dom";
import { GolfCourse } from "@/types";
import { ExternalLink, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useGolf } from "@/contexts/GolfContext";

interface CourseListProps {
  courses: GolfCourse[];
  onSelectCourse?: (course: GolfCourse) => void;
}

const CourseList = ({ courses, onSelectCourse }: CourseListProps) => {
  const { setCurrentCourse } = useGolf();

  const handleCourseSelect = (course: GolfCourse) => {
    setCurrentCourse(course);
    if (onSelectCourse) {
      onSelectCourse(course);
    }
  };

  return (
    <div className="space-y-4">
      {courses.map((course) => (
        <div key={course.id} className="course-card">
          <div className="flex items-start gap-3">
            <div 
              className="w-20 h-20 bg-muted rounded-md flex-shrink-0 bg-cover bg-center" 
              style={{ 
                backgroundImage: course.thumbnail 
                  ? `url(${course.thumbnail})` 
                  : 'url(/placeholder.svg)' 
              }}
            ></div>
            <div className="flex-grow">
              <h3 className="font-bold text-lg">{course.name}</h3>
              <div className="flex items-center gap-1 text-sm text-muted-foreground mb-1">
                <MapPin className="h-3 w-3" />
                <span>{course.address}</span>
              </div>
              <div className="text-sm">
                {course.holes} holes
                {course.distance !== undefined && (
                  <span className="ml-2">{course.distance.toFixed(1)} miles away</span>
                )}
              </div>
              <div className="flex gap-2 mt-2">
                <Button 
                  variant="default" 
                  size="sm"
                  onClick={() => handleCourseSelect(course)}
                >
                  Select Course
                </Button>
                {course.website && (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex items-center gap-1"
                    asChild
                  >
                    <a href={course.website} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-3 w-3" />
                      Website
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
      {courses.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          No courses found nearby. Try adjusting your search or adding a course manually.
        </div>
      )}
    </div>
  );
};

export default CourseList;
