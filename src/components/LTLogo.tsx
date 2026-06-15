import React, { useState, useEffect } from 'react';

interface LTLogoProps {
  className?: string; // Overall wrapper classes
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  lightText?: boolean;
}

export default function LTLogo({ className = '', size = 'md', showText = true, lightText = false }: LTLogoProps) {
  // Dimensions map
  const dimensions = {
    sm: { width: 44, height: 44, textClass: 'text-xs', descClass: 'text-[7px]' },
    md: { width: 64, height: 64, textClass: 'text-sm', descClass: 'text-[9px]' },
    lg: { width: 120, height: 120, textClass: 'text-xl', descClass: 'text-xs' },
    xl: { width: 220, height: 220, textClass: 'text-3xl', descClass: 'text-sm' },
  };

  const dim = dimensions[size];

  // Hex colors from official logo
  // Deep navy blue/cobalt palette matching the attached logo: #22436d
  const mainBlue = '#22436d';

  // State to check if a local PNG file like 'Logo Atualizado fundo branco.png' exists
  const [imgSrc, setImgSrc] = useState<string | null>(null);

  useEffect(() => {
    // List of common paths where the user can save or drag-and-drop their new logo PNG file
    const logoPaths = [
      '/Logo Atualizado fundo branco.png',
      '/Logo_Atualizado_fundo_branco.png',
      '/logo.png',
      '/assets/logo.png',
    ];

    let isMounted = true;

    const checkPaths = async () => {
      for (const path of logoPaths) {
        try {
          const isValid = await new Promise<boolean>((resolve) => {
            const img = new Image();
            img.onload = () => resolve(true);
            img.onerror = () => resolve(false);
            img.src = path;
          });
          if (isValid && isMounted) {
            setImgSrc(path);
            return;
          }
        } catch {
          // Ignore and check next path
        }
      }
    };

    checkPaths();

    return () => {
      isMounted = false;
    };
  }, []);

  // If a PNG image is found, render the actual image natively in high definition
  if (imgSrc) {
    return (
      <div className={`flex flex-col items-center justify-center ${className}`}>
        <img
          src={imgSrc}
          width={dim.width * 1.5}
          height={dim.height * 1.5}
          alt="LT Soluções"
          referrerPolicy="no-referrer"
          className="object-contain max-w-full drop-shadow-sm rounded-xl"
        />
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      {/* SVG Emblem Fallback */}
      <svg
        width={dim.width}
        height={dim.height}
        viewBox="0 0 240 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-transform duration-300 hover:scale-105"
      >
        <defs>
          {/* Subtle drop shadow for depth */}
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="1.5" dy="3.5" stdDeviation="3" floodOpacity="0.25" floodColor="#0d1b2a" />
          </filter>
          
          {/* Spherical gradients with off-center highlights for orbital spheres */}
          <radialGradient id="sphereGrad" cx="32%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="18%" stopColor="#98bfe9" />
            <stop offset="60%" stopColor="#2c5685" />
            <stop offset="92%" stopColor="#152f4c" />
            <stop offset="100%" stopColor="#0c1b2c" />
          </radialGradient>

          {/* Gradients for square nodes */}
          <linearGradient id="squareGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d1e3f7" />
            <stop offset="30%" stopColor="#4372a8" />
            <stop offset="85%" stopColor="#1c3d63" />
            <stop offset="100%" stopColor="#0d2139" />
          </linearGradient>

          {/* Metallic silver-blue gradient for orbits */}
          <linearGradient id="orbitGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f8fafd" />
            <stop offset="35%" stopColor="#c5daf0" />
            <stop offset="70%" stopColor="#7ba1ca" />
            <stop offset="100%" stopColor="#20456f" />
          </linearGradient>
        </defs>

        {/* 1. Tapered Navy Crescent (Sweeping right orbit) */}
        <path
          d="M 85,22 C 146,8 216,46 216,118 C 216,182 176,214 150,218 C 188,198 198,162 198,118 C 198,72 154,34 85,22 Z"
          fill={mainBlue}
          opacity="0.98"
        />

        {/* 2. Thin Tilted Ellipse (Inner orbit loop, silver-blue gradient) */}
        <ellipse
          cx="120"
          cy="120"
          rx="82"
          ry="56"
          stroke="url(#orbitGrad)"
          strokeWidth="3.2"
          transform="rotate(-28, 120, 120)"
          fill="none"
          opacity="0.9"
        />

        {/* 3. Left secondary orbit loop with nodes */}
        <path
          d="M 115,42 C 52,44 32,138 98,206"
          stroke={mainBlue}
          strokeWidth="4.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.98"
        />

        {/* 4. Active elements on tracks */}
        {/* Top glossy sphere */}
        <circle cx="132" cy="52" r="17.5" fill="url(#sphereGrad)" filter="url(#shadow)" />
        {/* Bottom glossy sphere */}
        <circle cx="118" cy="188" r="14" fill="url(#sphereGrad)" filter="url(#shadow)" />

        {/* Square node (upper left) */}
        <rect
          x="44"
          y="62"
          width="24"
          height="24"
          rx="4.5"
          transform="rotate(6, 44, 62)"
          fill="url(#squareGrad)"
          stroke="#ffffff"
          strokeWidth="1.2"
          filter="url(#shadow)"
        />

        {/* Diamond node (bottom left) */}
        <rect
          x="38"
          y="146"
          width="21"
          height="21"
          rx="4.5"
          transform="rotate(45, 38, 146)"
          fill="url(#squareGrad)"
          stroke="#ffffff"
          strokeWidth="1.2"
          filter="url(#shadow)"
        />

        {/* 5. Central Bold letters "LT" with high-fidelity 3D solid shadow extrusion */}
        <text
          x="126"
          y="146"
          fill="#cbd5e1"
          fontSize="82"
          fontWeight="900"
          fontFamily="'Outfit', 'Inter', sans-serif"
          textAnchor="middle"
          letterSpacing="-2"
          className="select-none"
        >
          LT
        </text>
        <text
          x="125"
          y="145"
          fill="#b5c9de"
          fontSize="82"
          fontWeight="900"
          fontFamily="'Outfit', 'Inter', sans-serif"
          textAnchor="middle"
          letterSpacing="-2"
          className="select-none"
        >
          LT
        </text>
        <text
          x="124"
          y="144"
          fill="#9fbcd8"
          fontSize="82"
          fontWeight="900"
          fontFamily="'Outfit', 'Inter', sans-serif"
          textAnchor="middle"
          letterSpacing="-2"
          className="select-none"
        >
          LT
        </text>

        {/* Main "LT" text on top */}
        <text
          x="121"
          y="141"
          fill={mainBlue}
          fontSize="82"
          fontWeight="900"
          fontFamily="'Outfit', 'Inter', sans-serif"
          textAnchor="middle"
          letterSpacing="-2"
          className="select-none"
        >
          LT
        </text>
      </svg>

      {/* 6. Typography below the emblem */}
      {showText && (
        <div className="text-center mt-3">
          <p
            className={`font-display text-2xl font-normal tracking-wide leading-none ${
              lightText ? 'text-white' : 'text-[#22436d]'
            }`}
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            soluções
          </p>
          <p
            className={`text-xs uppercase tracking-[0.25em] font-extrabold leading-none mt-1.5 ${
              lightText ? 'text-cyan-400' : 'text-[#22436d]'
            }`}
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            CLIMATIZAÇÃO
          </p>
        </div>
      )}
    </div>
  );
}
