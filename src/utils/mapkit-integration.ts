
// MapKit integration utilities

// Initialization function for MapKit
export const initializeMapKit = () => {
  if (typeof window !== 'undefined') {
    console.log('Initializing MapKit JS...');
    
    // Check if running in Xcode WebView
    const isNative = /(iPhone|iPad|iPod).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
    
    if (isNative) {
      console.log('Running in native iOS WebView - using native MapKit');
      // For native iOS apps, MapKit is already available through WKWebView integration
      setupMapKitListeners();
      
      // In native mode, we'll just dispatch the event directly
      window.dispatchEvent(new Event('mapkit-loaded'));
    } else {
      console.log('Using MapKit JS for web');
      
      // For web apps, we'd initialize MapKit JS here
      // This is a simplified placeholder - in a real app, you would:
      // 1. Create a JWT token from your server
      // 2. Initialize mapkit using the token
      
      setupMapKitListeners();
      
      // Simulating MapKit initialization for demo purposes
      setTimeout(() => {
        window.dispatchEvent(new Event('mapkit-loaded'));
      }, 500);
    }
  }
};

// Setup listeners for MapKit events
const setupMapKitListeners = () => {
  // Set up listener only once
  if (!(window as any).map_listeners_setup) {
    window.addEventListener('mapkit-loaded', () => {
      console.log('MapKit loaded successfully');
    });
    
    window.addEventListener('mapkit-error', (e: any) => {
      console.error('MapKit error:', e.detail);
    });
    
    (window as any).map_listeners_setup = true;
  }
};

// Simulate searching for golf courses with MapKit
export const searchGolfCoursesNearby = async (
  position: { latitude: number; longitude: number }
) => {
  console.log('Searching for golf courses near:', position);
  
  // This would be a real MapKit search in a production app
  // For now, we'll return an empty array and use our predefined courses
  return [];
};

// Function to get directions to a point
export const getDirectionsToPoint = (
  startPosition: { latitude: number; longitude: number },
  endPosition: { latitude: number; longitude: number }
) => {
  console.log('Getting directions from', startPosition, 'to', endPosition);
  
  // This would use MapKit's directions API in a real app
  return {
    distance: calculateDistance(startPosition, endPosition),
    duration: 0 // Would be calculated by MapKit
  };
};

// Helper function to calculate straight-line distance
const calculateDistance = (
  pos1: { latitude: number; longitude: number },
  pos2: { latitude: number; longitude: number }
) => {
  const R = 6371e3; // Earth's radius in meters
  const φ1 = (pos1.latitude * Math.PI) / 180;
  const φ2 = (pos2.latitude * Math.PI) / 180;
  const Δφ = ((pos2.latitude - pos1.latitude) * Math.PI) / 180;
  const Δλ = ((pos2.longitude - pos1.longitude) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  return distance; // in meters
};
