
import { useState, useEffect } from "react";
import { Position } from "@/types";
import { useToast } from "@/components/ui/use-toast";

export const useLocation = () => {
  const [position, setPosition] = useState<Position | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const getCurrentPosition = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      toast({
        title: "Location Error",
        description: "Geolocation is not supported by your browser",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setPosition({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        });
        setIsLoading(false);
        setError(null);
      },
      (error) => {
        setIsLoading(false);
        let errorMessage = "Unable to retrieve your location";
        
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = "User denied the request for Geolocation";
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = "Location information is unavailable";
            break;
          case error.TIMEOUT:
            errorMessage = "The request to get user location timed out";
            break;
        }
        
        setError(errorMessage);
        toast({
          title: "Location Error",
          description: errorMessage,
          variant: "destructive"
        });
      }
    );
  };

  // Setup continuous location tracking
  const startLocationTracking = (callback: (position: Position) => void) => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      return null;
    }

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const newPosition = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        };
        
        setPosition(newPosition);
        callback(newPosition);
        setError(null);
      },
      (error) => {
        setError("Error watching position: " + error.message);
      },
      { 
        enableHighAccuracy: true, 
        timeout: 15000, 
        maximumAge: 0 
      }
    );

    return watchId;
  };

  const stopLocationTracking = (watchId: number) => {
    if (watchId !== null) {
      navigator.geolocation.clearWatch(watchId);
    }
  };

  useEffect(() => {
    getCurrentPosition();
    
    // Cleanup function
    return () => {
      // Any cleanup code here if needed
    };
  }, []);

  return { 
    position, 
    error, 
    isLoading, 
    getCurrentPosition,
    startLocationTracking,
    stopLocationTracking
  };
};
