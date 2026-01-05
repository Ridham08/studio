import type { SVGProps } from 'react';

export function CoinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        {...props}
    >
      <defs>
        <linearGradient id="coin-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#FBBF24', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#F59E0B', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="10" fill="url(#coin-gradient)" stroke="#D97706" />
      <path 
        d="M12 6v12M15 9l-6 6M9 9l6 6" 
        stroke="#FDE68A" 
        strokeWidth="1.5" 
        opacity="0.2" 
        transform="rotate(45 12 12)"
      />
      <text 
        x="12" 
        y="16" 
        fill="#92400E" 
        textAnchor="middle" 
        fontSize="10"
        fontWeight="bold"
        fontFamily="sans-serif"
      >
        $
      </text>
    </svg>
  );
}
