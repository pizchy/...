import React from 'react';

interface AlpineCrestLogoProps {
  className?: string;
}

export const AlpineCrestLogo: React.FC<AlpineCrestLogoProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Crown */}
    <path
      d="M22 14L26 8L32 13L38 8L42 14H22Z"
      fill="#D4AF37"
    />
    {/* Shield */}
    <path
      d="M14 18H50V33C50 45 41 53 32 57C23 53 14 45 14 33V18Z"
      fill="#0A1914"
      stroke="#D4AF37"
      strokeWidth="2.5"
    />
    <path
      d="M18 21.5H46V33C46 42.5 39 49 32 52.5C25 49 18 42.5 18 33V21.5Z"
      stroke="#E5C158"
      strokeOpacity="0.4"
      strokeWidth="1"
    />
    {/* Crossed Golf Clubs */}
    <path
      d="M23 43L40 25"
      stroke="#E5C158"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M41 43L24 25"
      stroke="#E5C158"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <ellipse cx="22.5" cy="43.5" rx="3" ry="1.8" transform="rotate(-35 22.5 43.5)" fill="#D4AF37" />
    <ellipse cx="41.5" cy="43.5" rx="3" ry="1.8" transform="rotate(35 41.5 43.5)" fill="#D4AF37" />
    {/* Center Tee & Ball */}
    <circle cx="32" cy="27" r="2.6" fill="#F6F3EA" stroke="#D4AF37" strokeWidth="1" />
    <path d="M32 30V36" stroke="#D4AF37" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);
