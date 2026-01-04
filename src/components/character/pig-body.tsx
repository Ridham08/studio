import type { SVGProps } from 'react';

export function PigBody(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" {...props}>
      {/* Main Body */}
      <g>
        {/* Feet */}
        <path d="M70 175 C 65 180, 80 180, 85 170 Z" fill="#A78C8C" />
        <path d="M130 175 C 135 180, 120 180, 115 170 Z" fill="#A78C8C" />

        {/* Body */}
        <path d="M60,110 C 40,180 160,180 140,110 C 130,80 70,80 60,110 Z" fill="#FADADD" />
        {/* Belly */}
        <path d="M80,115 C 70,160 130,160 120,115 C 115,105 85,105 80,115 Z" fill="#FDEEE8" />

        {/* Head */}
        <circle cx="100" cy="80" r="50" fill="#FADADD" />
        
        {/* Ears */}
        <path d="M50,70 C 40,40 70,40 70,70 L 60,80 Z" fill="#F8C4C4"/>
        <path d="M150,70 C 160,40 130,40 130,70 L 140,80 Z" fill="#F8C4C4"/>
        <path d="M60,70 C 55,50 70,50 70,70" fill="#FADADD"/>
        <path d="M140,70 C 145,50 130,50 130,70" fill="#FADADD"/>

        {/* Snout */}
        <ellipse cx="100" cy="90" rx="18" ry="13" fill="#F8C4C4" />
        <ellipse cx="95" cy="90" rx="3" ry="4" fill="#E0A9A9" />
        <ellipse cx="105" cy="90" rx="3" ry="4" fill="#E0A9A9" />
        <path d="M95,100 C 100,105 105,100 95,100" stroke="#E0A9A9" strokeWidth="1" fill="none" />
        
        {/* Eyes */}
        <circle cx="82" cy="75" r="6" fill="#2c2c2c" />
        <circle cx="118" cy="75" r="6" fill="#2c2c2c" />

        {/* Cheeks */}
        <circle cx="70" cy="88" r="4" fill="#FDD7D7" opacity="0.8"/>
        <circle cx="130" cy="88" r="4" fill="#FDD7D7" opacity="0.8"/>
        
        {/* Tail */}
        <path d="M60,150 C 50,160 50,140 60,150" stroke="#F8C4C4" fill="none" strokeWidth="2" strokeLinecap="round"/>
      </g>
    </svg>
  );
}