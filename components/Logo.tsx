import React from 'react';

const Logo = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 200 200"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="PlanificaT Logo"
    role="img"
  >
    <rect width="200" height="200" rx="30" fill="#f1f5f9" />
    <g transform="translate(35, 25) scale(1.3)">
        <rect x="10" y="10" width="15" height="15" rx="3" fill="#475569" />
        <rect x="30" y="12.5" width="60" height="10" rx="5" fill="#cbd5e1" />
        
        <rect x="10" y="35" width="15" height="15" rx="3" fill="#0ea5e9" />
        <rect x="30" y="37.5" width="60" height="10" rx="5" fill="#cbd5e1" />

        <rect x="10" y="60" width="15" height="15" rx="3" fill="#4ade80" />
        <rect x="30" y="62.5" width="60" height="10" rx="5" fill="#cbd5e1" />
        
        <rect x="10" y="85" width="80" height="25" rx="5" fill="#1e293b" />
        <path
            d="M 28 98 l 12 10 l 25 -20"
            stroke="#4ade80"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </g>
    <text
      x="100"
      y="170"
      fontFamily="Poppins, sans-serif"
      fontSize="30"
      fontWeight="700"
      fill="#1e293b"
      textAnchor="middle"
    >
      PlanificaT
    </text>
  </svg>
);

export default Logo;
