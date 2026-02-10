import { useEffect, useState } from "react";

declare const setInterval: typeof globalThis.setInterval;
declare const clearInterval: typeof globalThis.clearInterval;
declare const setTimeout: typeof globalThis.setTimeout;
declare const clearTimeout: typeof globalThis.clearTimeout;

interface AppLoaderProps {
  onLoadComplete?: () => void;
  minimumLoadTime?: number; // in milliseconds
}

export function AppLoader({ onLoadComplete, minimumLoadTime = 1000 }: AppLoaderProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, minimumLoadTime / 10);

    // Call onLoadComplete when done
    const timeout = setTimeout(() => {
      onLoadComplete?.();
    }, minimumLoadTime);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [onLoadComplete, minimumLoadTime]);

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="text-center">
        {/* Logo/Brand */}
        <div className="mb-8 animate-bounce">
          <h1 className="text-6xl font-bold text-white mb-2">FoodNow</h1>
          <p className="text-xl text-red-100">Delicious food at your fingertips</p>
        </div>

        {/* Loading bar */}
        <div className="w-64 mx-auto">
          <div className="bg-white/30 rounded-full h-2 overflow-hidden">
            <div
              className="bg-white h-full transition-all duration-300 ease-out rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-white text-sm mt-3 font-medium">{progress}%</p>
        </div>

        {/* Animated dots */}
        <div className="mt-6 flex justify-center gap-2">
          <span className="w-3 h-3 bg-white rounded-full animate-pulse" style={{ animationDelay: "0ms" }} />
          <span className="w-3 h-3 bg-white rounded-full animate-pulse" style={{ animationDelay: "150ms" }} />
          <span className="w-3 h-3 bg-white rounded-full animate-pulse" style={{ animationDelay: "300ms" }} />
        </div>
      </div>
    </div>
  );
}

// ========================================
// LoadingPage.tsx - General loading page
// ========================================
export function LoadingPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="relative w-24 h-24 mx-auto mb-6">
          {/* Spinning loader */}
          <div className="absolute inset-0 border-4 border-red-200 rounded-full" />
          <div className="absolute inset-0 border-4 border-transparent border-t-red-600 rounded-full animate-spin" />
          
          {/* Center icon */}
          <div className="absolute inset-0 flex items-center justify-center text-3xl">
            🍔
          </div>
        </div>
        
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Loading...</h2>
        <p className="text-gray-600">Please wait while we prepare your experience</p>
      </div>
    </div>
  );
}

// ========================================
// LoadingSpinner.tsx - Small inline spinner
// ========================================
interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  text?: string;
}

export function LoadingSpinner({ size = "md", text }: LoadingSpinnerProps) {
  const sizes = {
    sm: "w-4 h-4",
    md: "w-8 h-8",
    lg: "w-12 h-12"
  };

  return (
    <div className="flex items-center justify-center gap-3">
      <div className={`${sizes[size]} relative`}>
        <div className="absolute inset-0 border-2 border-red-200 rounded-full" />
        <div className="absolute inset-0 border-2 border-transparent border-t-red-600 rounded-full animate-spin" />
      </div>
      {text && <span className="text-gray-600">{text}</span>}
    </div>
  );
}

// ========================================
// SkeletonLoader.tsx - Content skeleton
// ========================================
export function SkeletonCard() {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden animate-pulse">
      <div className="h-48 bg-gray-200" />
      <div className="p-4">
        <div className="h-4 bg-gray-200 rounded w-3/4 mb-3" />
        <div className="h-3 bg-gray-200 rounded w-1/2 mb-4" />
        <div className="flex justify-between">
          <div className="h-3 bg-gray-200 rounded w-1/4" />
          <div className="h-3 bg-gray-200 rounded w-1/4" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonList({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-white rounded-lg p-4 shadow-sm animate-pulse">
          <div className="flex gap-4">
            <div className="w-16 h-16 bg-gray-200 rounded-lg" />
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-gray-200 rounded w-3/4" />
              <div className="h-3 bg-gray-200 rounded w-1/2" />
              <div className="h-3 bg-gray-200 rounded w-1/3" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ========================================
// Example Usage Component
// ========================================
export function LoadingExamples() {
  const [showAppLoader, setShowAppLoader] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div className="p-8 space-y-8">
      <h1 className="text-3xl font-bold">Loading Components Demo</h1>

      {/* App Loader Demo */}
      <section>
        <h2 className="text-xl font-semibold mb-4">App Loader (Initial Load)</h2>
        <button
          onClick={() => setShowAppLoader(true)}
          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
        >
          Show App Loader
        </button>
        {showAppLoader && (
          <AppLoader onLoadComplete={() => setShowAppLoader(false)} />
        )}
      </section>

      {/* Loading Spinner Demo */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Loading Spinners</h2>
        <div className="flex gap-8 items-center">
          <LoadingSpinner size="sm" />
          <LoadingSpinner size="md" text="Loading..." />
          <LoadingSpinner size="lg" text="Please wait" />
        </div>
      </section>

      {/* Skeleton Demo */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Skeleton Loaders</h2>
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
        <SkeletonList count={3} />
      </section>

      {/* Loading Page Demo */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Full Page Loader</h2>
        <button
          onClick={() => setIsLoading(!isLoading)}
          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
        >
          Toggle Loading Page
        </button>
        {isLoading && (
          <div className="fixed inset-0 z-50">
            <LoadingPage />
          </div>
        )}
      </section>
    </div>
  );
}