import type { SVGProps } from 'react';

// --- HATS ---
export const Beanie = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 200 260" {...props}>
    <g fill="#537E72">
      <path d="M70,55 Q100,20 130,55 L135,65 L65,65 Z" />
      <rect x="65" y="60" width="70" height="10" rx="5" />
    </g>
  </svg>
);
export const TopHat = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 200 260" {...props}>
    <g fill="#333">
      <rect x="65" y="10" width="70" height="50" />
      <rect x="50" y="60" width="100" height="10" rx="5" />
    </g>
  </svg>
);
export const Crown = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 200 260" {...props}>
    <g fill="#FFD700" stroke="#DAA520" strokeWidth="2">
      <path d="M70 60 L75 30 L100 45 L125 30 L130 60 H70 Z" />
    </g>
  </svg>
);

// --- SHIRTS ---
export const GreenTee = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 200 260" {...props}>
    <g fill="#9CC97F">
      <path d="M45,130 L155,130 L155,210 Q100,230 45,210 Z" />
      <path d="M45,130 L20,160 L45,180 Z" />
      <path d="M155,130 L180,160 L155,180 Z" />
    </g>
  </svg>
);
export const BusinessSuit = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 200 260" {...props}>
    <g fill="#122B1D">
      {/* Jacket */}
      <path d="M45,130 L155,130 L155,210 Q100,230 45,210 Z" />
      <path d="M45,130 L20,160 L45,180 Z" />
      <path d="M155,130 L180,160 L155,180 Z" />
      {/* Shirt */}
      <polygon points="90,130 110,130 105,150 95,150" fill="white" />
      {/* Tie */}
      <polygon points="98,150 102,150 102,170 100,180 98,170" fill="#90B7BF" />
    </g>
  </svg>
);
export const Hoodie = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 200 260" {...props}>
    <g fill="#537E72">
      <path d="M45,130 L155,130 L155,210 Q100,230 45,210 Z" />
      <path d="M45,130 L20,160 L45,180 Z" />
      <path d="M155,130 L180,160 L155,180 Z" />
      <path d="M80,110 C80,80 120,80 120,110" fill="none" stroke="#537E72" strokeWidth="15" />
    </g>
  </svg>
);

// --- SHOES ---
export const Sneakers = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 200 260" {...props}>
    <g fill="#CDDECB" stroke="white" strokeWidth="2">
      <ellipse cx="75" cy="245" rx="22" ry="12" />
      <ellipse cx="125" cy="245" rx="22" ry="12" />
    </g>
  </svg>
);
export const LeatherShoes = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 200 260" {...props}>
    <g fill="#6F4E37">
      <ellipse cx="75" cy="245" rx="22" ry="10" />
      <ellipse cx="125"cy="245" rx="22" ry="10" />
    </g>
  </svg>
);
export const Boots = (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 200 260" {...props}>
      <g fill="#A56A43">
        <rect x="55" y="235" width="40" height="20" rx="8"/>
        <rect x="105" y="235" width="40" height="20" rx="8"/>
      </g>
    </svg>
  );

// --- ACCESSORIES ---
export const Microphone = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 200 260" {...props}>
    <g transform="rotate(25, 30, 190)">
      <rect x="20" y="160" width="10" height="30" fill="#999" />
      <circle cx="25" cy="150" r="12" fill="#666" />
    </g>
  </svg>
);
export const MoneyBag = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 200 260" {...props}>
    <g transform="translate(-130, 40) scale(0.8)">
      <path d="M180,170 C170,160 190,150 200,160 C210,170 230,170 230,190 S210,230 190,230 S170,210 170,190 S190,180 180,170 Z" fill="#9CC97F"/>
      <text x="187" y="205" fontSize="24" fill="#122B1D" fontWeight="bold">$</text>
    </g>
  </svg>
);
export const Diamond = (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 200 260" {...props}>
        <g transform="translate(0, 140) scale(0.2)">
            <path d="M100 20 L150 80 L100 140 L50 80 Z" fill="#90B7BF"/>
            <path d="M50 80 L100 90 L150 80" fill="white" opacity="0.5"/>
            <path d="M100 20 L100 90 L50 80" fill="#B6DDE4" />
        </g>
    </svg>
);
