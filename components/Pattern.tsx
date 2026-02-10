import React from 'react';

type PatternVariant = 'geometric' | 'arabesque' | 'geometric-star';

interface IslamicPatternProps {
  opacity?: number;
  className?: string;
  variant?: PatternVariant;
}

export const IslamicPattern = ({ 
  opacity = 0.05, 
  className = "", 
  variant = 'geometric' 
}: IslamicPatternProps) => {
  const patternId = `islamic-pattern-${variant}`;

  // Define dimensions based on variant to ensure seamless tiling
  const size = variant === 'geometric' ? 60 : 40;

  return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`} style={{ opacity }}>
      <svg width="100%" height="100%">
        <defs>
          <pattern id={patternId} x="0" y="0" width={size} height={size} patternUnits="userSpaceOnUse">
            {variant === 'geometric' ? (
              <>
                {/* Original Geometric (Squares/Diamonds) - Kept for Header/Hero consistency */}
                <path d="M30 0 L60 30 L30 60 L0 30 Z" fill="none" stroke="currentColor" strokeWidth="1"/>
                <rect x="20" y="20" width="20" height="20" transform="rotate(45 30 30)" fill="none" stroke="currentColor" strokeWidth="0.5" />
                <circle cx="30" cy="30" r="4" fill="currentColor" className="opacity-40"/>
              </>
            ) : variant === 'geometric-star' ? (
              <>
                {/* New Geometric (8-point Star/Octagram) - For Listing Cards */}
                <path d="M20 0 L25 15 L40 20 L25 25 L20 40 L15 25 L0 20 L15 15 Z" fill="none" stroke="currentColor" strokeWidth="0.8"/>
                <circle cx="20" cy="20" r="2" fill="currentColor" />
                <rect x="0" y="0" width="40" height="40" fill="none" stroke="none" />
              </>
            ) : (
              <>
                {/* Flowing Floral Arabesque Vine - For Bottom Nav */}
                 <path d="M0 40 C 10 40 10 20 20 20 C 30 20 30 0 40 0" fill="none" stroke="currentColor" strokeWidth="1" />
                 <path d="M40 40 C 30 40 30 20 20 20 C 10 20 10 0 0 0" fill="none" stroke="currentColor" strokeWidth="1" />
                 <circle cx="20" cy="20" r="1.5" fill="currentColor" />
              </>
            )}
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} className="text-current"/>
      </svg>
    </div>
  );
};