import { cn } from '@/lib/utils';

export function Logo(props: React.SVGProps<SVGSVGElement>) {
  const { className, ...rest } = props;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 160 160"
      className={cn(className)}
      {...rest}
    >
      <defs>
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#FFD700', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#DAA520', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <g>
        {/* Shield Background */}
        <path 
          d="M80 10 C 85 10, 110 15, 140 30 L 140 90 C 140 120, 110 145, 80 150 C 50 145, 20 120, 20 90 L 20 30 C 50 15, 75 10, 80 10 Z" 
          fill="#1F1A17" 
        />
        <path 
          d="M80 10 C 85 10, 110 15, 140 30 L 140 90 C 140 120, 110 145, 80 150 C 50 145, 20 120, 20 90 L 20 30 C 50 15, 75 10, 80 10 Z" 
          stroke="url(#goldGradient)"
          strokeWidth="3"
          fill="none"
        />

        {/* BML Text */}
        <text
          x="50%"
          y="50%"
          dominantBaseline="central"
          textAnchor="middle"
          fontSize="48"
          fontFamily="Georgia, serif"
          fontWeight="bold"
          fill="url(#goldGradient)"
          letterSpacing="2"
        >
          BML
        </text>

        {/* Events Banner */}
        <path 
          d="M30 100 Q 80 115, 130 100 L 130 120 Q 80 135, 30 120 Z"
          fill="#1F1A17"
          stroke="url(#goldGradient)"
          strokeWidth="1.5"
        />
        <text
          x="50%"
          y="110"
          dominantBaseline="central"
          textAnchor="middle"
          fontSize="14"
          fontFamily="Georgia, serif"
          fill="url(#goldGradient)"
          letterSpacing="1"
        >
          EVENTS
        </text>
      </g>
    </svg>
  );
}
