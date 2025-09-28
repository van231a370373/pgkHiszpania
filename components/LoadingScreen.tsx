import React, { useState, useEffect } from 'react';

interface LoadingScreenProps {
  isLoading: boolean;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ isLoading }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isLoading) return;

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 200);

    return () => clearInterval(interval);
  }, [isLoading]);

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 overflow-hidden">
      {/* Premium animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-pgk-blue via-pgk-blue-dark to-pgk-gradient-end">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pgk-gold/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-pgk-gold-light/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white/10 rounded-full blur-2xl animate-ping"></div>
      </div>

      {/* Glassmorphism loading container */}
      <div className="relative backdrop-blur-xl bg-white/10 rounded-3xl p-12 border border-white/20 shadow-glass max-w-md w-full mx-4">
        {/* Simple, clean premium logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-pgk-gold to-pgk-gold-light rounded-2xl flex items-center justify-center shadow-xl mx-auto mb-4">
            <span className="text-2xl font-black text-white">€</span>
          </div>
          <h1 className="text-white font-display font-bold text-xl mb-1">PGK</h1>
          <p className="text-pgk-gold text-sm font-medium">Cargando experiencia premium...</p>
        </div>

        {/* Premium loading animation */}
        <div className="relative mb-8">
          {/* Outer rotating ring */}
          <div className="w-24 h-24 mx-auto mb-4 relative">
            <div className="absolute inset-0 rounded-full border-4 border-white/20"></div>
            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-pgk-gold border-r-pgk-gold animate-spin"></div>
            {/* Inner pulsing core */}
            <div className="absolute inset-2 rounded-full bg-gradient-to-br from-pgk-gold to-pgk-gold-light animate-pulse"></div>
          </div>

          {/* Progress text with shimmer effect */}
          <div className="text-center">
            <div className="inline-block relative">
              <p className="text-2xl font-black text-white mb-2 bg-gradient-to-r from-white via-pgk-gold to-white bg-clip-text text-transparent">
                Cargando... {Math.min(100, Math.round(progress))}%
              </p>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
            </div>
          </div>
        </div>

        {/* Premium progress bar */}
        <div className="mb-6">
          <div className="h-2 bg-white/20 rounded-full overflow-hidden shadow-inner">
            <div
              className="h-full bg-gradient-to-r from-pgk-gold via-pgk-gold-light to-pgk-gold transition-all duration-500 ease-out rounded-full"
              style={{ width: `${Math.min(100, progress)}%` }}
            >
              <div className="h-full bg-gradient-to-r from-transparent via-white/50 to-transparent animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Premium status messages */}
        <div className="text-center">
          <div className="text-white/80 text-sm font-medium opacity-0 animate-fade-in-up" style={{ animationDelay: '0.5s', animationFillMode: 'forwards' }}>
            Optimizando experiencia premium...
          </div>
        </div>

        {/* Floating premium elements */}
        <div className="absolute -top-2 -right-2 w-3 h-3 bg-pgk-gold rounded-full animate-ping animation-delay-1000"></div>
        <div className="absolute -bottom-2 -left-2 w-2 h-2 bg-pgk-gold-light rounded-full animate-ping animation-delay-2000"></div>
      </div>
    </div>
  );
};

export default LoadingScreen;
