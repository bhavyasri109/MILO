import { lazy, Suspense } from 'react';

// Lazy load components with Suspense fallback
export const lazyLoadComponent = (importFunc, fallback = null) => {
  const Component = lazy(importFunc);
  return (props) => (
    <Suspense fallback={fallback || <div className="flex items-center justify-center h-screen">Loading...</div>}>
      <Component {...props} />
    </Suspense>
  );
};

// Debounce function for API calls
export const debounce = (func, delay = 300) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

// Throttle function for frequent events
export const throttle = (func, delay = 300) => {
  let lastCall = 0;
  return (...args) => {
    const now = Date.now();
    if (now - lastCall >= delay) {
      func(...args);
      lastCall = now;
    }
  };
};

// Request animation frame throttle for smooth animations
export const rafThrottle = (func) => {
  let rafId;
  return (...args) => {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => func(...args));
  };
};

// Intersection Observer for lazy loading images and components
export const createIntersectionObserver = (callback, options = {}) => {
  const defaultOptions = {
    root: null,
    rootMargin: '50px',
    threshold: 0.01,
    ...options,
  };
  
  return new IntersectionObserver(callback, defaultOptions);
};

// Optimize image loading with low quality placeholder
export const getOptimizedImageUrl = (url, width = 800, quality = 80) => {
  // For services like Cloudinary or similar
  if (url.includes('cloudinary')) {
    return url.replace('/upload/', `/upload/w_${width},q_${quality}/`);
  }
  return url;
};
