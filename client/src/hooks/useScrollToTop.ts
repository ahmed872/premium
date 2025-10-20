import { useEffect } from 'react';
import { useLocation } from 'wouter';

/**
 * Custom hook to scroll to top when route changes
 */
export function useScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant' // Use 'instant' for immediate scroll, or 'smooth' for smooth animation
    });
  }, [location]);
}
