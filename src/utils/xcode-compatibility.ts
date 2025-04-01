
// This file contains utilities and configuration to ensure compatibility with Xcode and MapKit

// MapKit initialization function - to be called when the app starts
export const initializeMapKit = () => {
  if (typeof window !== 'undefined') {
    // Check if we're running on iOS
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
    
    if (isIOS) {
      console.log('Initializing MapKit for iOS...');
      
      // Add iOS-specific meta tags for web app mode
      addIOSMetaTags();
      
      // Add additional iOS event listeners if needed
      document.addEventListener('gesturestart', function (e) {
        e.preventDefault(); // Prevents iOS zoom gesture
      });
    }
  }
};

// Add meta tags needed for proper iOS web app behavior
const addIOSMetaTags = () => {
  if (typeof document !== 'undefined') {
    const metaTags = [
      { name: 'apple-mobile-web-app-capable', content: 'yes' },
      { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no' }
    ];
    
    metaTags.forEach(tag => {
      // Check if meta tag already exists
      let metaTag = document.querySelector(`meta[name="${tag.name}"]`);
      
      // If not, create and append it
      if (!metaTag) {
        metaTag = document.createElement('meta');
        (metaTag as HTMLMetaElement).name = tag.name;
        (metaTag as HTMLMetaElement).content = tag.content;
        document.head.appendChild(metaTag);
      }
    });
  }
};

// Function to check if we're running in an Xcode-built environment
export const isXcodeEnvironment = (): boolean => {
  if (typeof window !== 'undefined') {
    // Check for iOS WebView
    const isIOSWebView = /(iPhone|iPad|iPod).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
    
    // Additional checks could be implemented based on specific Xcode build configurations
    return isIOSWebView;
  }
  return false;
};

// Adjust app behavior based on Xcode environment
export const configureForXcode = () => {
  if (isXcodeEnvironment()) {
    console.log('Running in Xcode-built environment, applying specific configurations...');
    
    // Set safe area insets for proper display on iOS devices with notches
    document.documentElement.style.setProperty('--safe-area-inset-top', 'env(safe-area-inset-top)');
    document.documentElement.style.setProperty('--safe-area-inset-bottom', 'env(safe-area-inset-bottom)');
    document.documentElement.style.setProperty('--safe-area-inset-left', 'env(safe-area-inset-left)');
    document.documentElement.style.setProperty('--safe-area-inset-right', 'env(safe-area-inset-right)');
    
    // Add additional Xcode/iOS-specific behavior
    setupIOSAppEvents();
  }
};

// Setup iOS app-specific events
const setupIOSAppEvents = () => {
  if (typeof window !== 'undefined') {
    // Listen for app lifecycle events if available in WKWebView
    document.addEventListener('pause', () => {
      console.log('App paused (background)');
    });
    
    document.addEventListener('resume', () => {
      console.log('App resumed (foreground)');
    });
    
    // Override back button behavior to work with native navigation
    window.addEventListener('popstate', function(e) {
      // Can communicate with native app here if needed
    });
  }
};
