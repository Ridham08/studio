import type { SVGProps } from 'react';

// --- HATS ---
export const Beanie = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 200 200" {...props}>
    <g fill="#537E72" transform="translate(0, -10)">
      <path d="M75,55 Q100,20 125,55 L130,65 L70,65 Z" />
      <rect x="70" y="60" width="60" height="10" rx="5" />
    </g>
  </svg>
);
export const TopHat = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 200 200" {...props}>
    <g fill="#333" transform="translate(0, -25)">
      <rect x="65" y="10" width="70" height="50" />
      <rect x="50" y="60" width="100" height="10" rx="5" />
    </g>
  </svg>
);
export const Crown = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 200 200" {...props}>
    <g fill="#FFD700" stroke="#DAA520" strokeWidth="2" transform="translate(0, -20)">
      <path d="M70 60 L75 30 L100 45 L125 30 L130 60 H70 Z" />
    </g>
  </svg>
);

// --- SHIRTS ---
export const GreenTee = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 200 200" {...props}>
    <g fill="#9CC97F">
        <path d="M65,100 C 60 140, 140 140, 135 100 L130 155 L70 155 Z" />
    </g>
  </svg>
);
export const BusinessSuit = (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 200 200" {...props}>
    <g>
        {/* Jacket */}
        <path d="M65,100 C 60 140, 140 140, 135 100 L130 155 L70 155 Z" fill="#122B1D" />
        {/* Shirt */}
        <polygon points="90,105 110,105 105,120 95,120" fill="white" />
        {/* Tie */}
        <polygon points="98,120 102,120 102,140 100,145 98,140" fill="#90B7BF" />
    </g>
  </svg>
);
export const Hoodie = (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 200 200" {...props}>
    <g fill="#537E72">
        <path d="M65,100 C 60 140, 140 140, 135 100 L130 155 L70 155 Z" />
        <path d="M80,85 C80,60 120,60 120,85" fill="none" stroke="#537E72" strokeWidth="12" />
    </g>
  </svg>
);

// --- SHOES ---
export const Sneakers = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 200 200" {...props}>
    <g fill="#CDDECB" stroke="white" strokeWidth="2" transform="translate(0, 10)">
      <ellipse cx="78" cy="168" rx="18" ry="10" />
      <ellipse cx="122" cy="168" rx="18" ry="10" />
    </g>
  </svg>
);
export const LeatherShoes = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 200 200" {...props}>
    <g fill="#6F4E37" transform="translate(0, 10)">
        <ellipse cx="78" cy="168" rx="18" ry="9" />
        <ellipse cx="122" cy="168" rx="18" ry="9" />
    </g>
  </svg>
);
export const Boots = (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 200 200" {...props}>
      <g fill="#A56A43" transform="translate(0, 5)">
        <rect x="62" y="160" width="32" height="16" rx="6"/>
        <rect x="106" y="160" width="32" height="16" rx="6"/>
      </g>
    </svg>
  );

// --- ACCESSORIES ---
export const Microphone = (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 200 200" {...props}>
    <g transform="rotate(20, 40, 130) translate(5, 5)">
      <rect x="30" y="110" width="8" height="25" fill="#999" />
      <circle cx="34" cy="102" r="10" fill="#666" />
    </g>
  </svg>
);
export const MoneyBag = (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 200 200" {...props}>
    <g transform="translate(130, 95) scale(0.3)">
      <path d="M180,170 C170,160 190,150 200,160 C210,170 230,170 230,190 S210,230 190,230 S170,210 170,190 S190,180 180,170 Z" fill="#9CC97F"/>
      <text x="187" y="205" fontSize="24" fill="#122B1D" fontWeight="bold">$</text>
    </g>
  </svg>
);
export const Diamond = (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 200 200" {...props}>
    <g transform="translate(25, 90) scale(0.15)">
            <path d="M100 20 L150 80 L100 140 L50 80 Z" fill="#90B7BF"/>
            <path d="M50 80 L100 90 L150 80" fill="white" opacity="0.5"/>
            <path d="M100 20 L100 90 L50 80" fill="#B6DDE4" />
        </g>
    </svg>
);