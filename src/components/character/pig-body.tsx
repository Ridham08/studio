import type { SVGProps } from 'react';

export function PigBody(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg" {...props}>
      <g fill="#FADADD">
        {/* Head */}
        <ellipse cx="100" cy="80" rx="60" ry="55" />
        {/* Ears */}
        <path d="M40,70 Q50,30 70,50 L40,70 Z" />
        <path d="M160,70 Q150,30 130,50 L160,70 Z" />
        {/* Snout */}
        <ellipse cx="100" cy="95" rx="25" ry="15" fill="#F8C4C4" />
        <ellipse cx="95" cy="95" rx="3" ry="5" fill="#E0A9A9" />
        <ellipse cx="105" cy="95" rx="3" ry="5" fill="#E0A9A9" />
        {/* Eyes */}
        <circle cx="80" cy="75" r="5" fill="#2c2c2c" />
        <circle cx="120" cy="75" r="5" fill="#2c2c2c" />
        {/* Body */}
        <ellipse cx="100" cy="180" rx="55" ry="65" />
        {/* Arms */}
        <ellipse cx="40" cy="170" rx="15" ry="35" transform="rotate(-20, 40, 170)" />
        <ellipse cx="160" cy="170" rx="15" ry="35" transform="rotate(20, 160, 170)" />
        {/* Legs */}
        <ellipse cx="75" cy="240" rx="20" ry="15" />
        <ellipse cx="125" cy="240" rx="20" ry="15" />
      </g>
    </svg>
  );
}
