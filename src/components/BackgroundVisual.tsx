import { motion } from "motion/react";

export function BackgroundVisual() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none select-none">
      <motion.div
        className="absolute inset-0 w-full h-full"
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <svg
          className="absolute inset-0 w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          style={{ opacity: 0.18 }}
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <radialGradient id="rg1" cx="30%" cy="25%" r="55%">
              <stop offset="0%" stopColor="#062A4F" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#062A4F" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="rg2" cx="75%" cy="70%" r="45%">
              <stop offset="0%" stopColor="#0B3A68" stopOpacity="0.10" />
              <stop offset="100%" stopColor="#0B3A68" stopOpacity="0" />
            </radialGradient>
            <pattern
              id="grid"
              width="60"
              height="60"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 60 0 L 0 0 0 60"
                fill="none"
                stroke="#062A4F"
                strokeWidth="0.5"
                strokeOpacity="0.12"
              />
            </pattern>
            <pattern
              id="dots"
              width="60"
              height="60"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="30" cy="30" r="1" fill="#062A4F" fillOpacity="0.15" />
            </pattern>
          </defs>

          {/* Soft radial gradients */}
          <rect width="100%" height="100%" fill="url(#rg1)" />
          <rect width="100%" height="100%" fill="url(#rg2)" />

          {/* Architectural grid */}
          <rect width="100%" height="100%" fill="url(#grid)" />

          {/* Intersection dots */}
          <rect width="100%" height="100%" fill="url(#dots)" />

          {/* Horizontal structural lines */}
          <line x1="0" y1="33%" x2="100%" y2="33%" stroke="#062A4F" strokeWidth="0.4" strokeOpacity="0.08" />
          <line x1="0" y1="66%" x2="100%" y2="66%" stroke="#062A4F" strokeWidth="0.4" strokeOpacity="0.08" />

          {/* Diagonal accent lines — architectural feel */}
          <line x1="0" y1="0" x2="40%" y2="100%" stroke="#062A4F" strokeWidth="0.5" strokeOpacity="0.05" />
          <line x1="100%" y1="0" x2="60%" y2="100%" stroke="#062A4F" strokeWidth="0.5" strokeOpacity="0.05" />

          {/* Node clusters */}
          <circle cx="28%" cy="22%" r="3" fill="none" stroke="#062A4F" strokeWidth="0.8" strokeOpacity="0.2" />
          <circle cx="28%" cy="22%" r="6" fill="none" stroke="#062A4F" strokeWidth="0.4" strokeOpacity="0.1" />

          <circle cx="72%" cy="65%" r="3" fill="none" stroke="#0B3A68" strokeWidth="0.8" strokeOpacity="0.18" />
          <circle cx="72%" cy="65%" r="6" fill="none" stroke="#0B3A68" strokeWidth="0.4" strokeOpacity="0.09" />

          <circle cx="55%" cy="38%" r="2" fill="#062A4F" fillOpacity="0.12" />
          <circle cx="22%" cy="58%" r="2" fill="#062A4F" fillOpacity="0.10" />

          {/* Connecting lines between nodes */}
          <line x1="28%" y1="22%" x2="55%" y2="38%" stroke="#062A4F" strokeWidth="0.5" strokeOpacity="0.1" />
          <line x1="55%" y1="38%" x2="72%" y2="65%" stroke="#062A4F" strokeWidth="0.5" strokeOpacity="0.1" />
          <line x1="22%" y1="58%" x2="55%" y2="38%" stroke="#062A4F" strokeWidth="0.5" strokeOpacity="0.08" />
        </svg>
      </motion.div>
    </div>
  );
}
