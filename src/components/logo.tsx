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
          <stop offset="0%" style={{ stopColor: '#E1C48F', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#B8860B', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <g>
        {/* Main circular background */}
        <circle cx="80" cy="70" r="60" fill="#1A1A1A" />
        
        {/* Gold border */}
        <circle cx="80" cy="70" r="60" fill="none" stroke="url(#goldGradient)" strokeWidth="2.5" />

        {/* BML Monogram */}
        <text
          x="50%"
          y="46%"
          dominantBaseline="central"
          textAnchor="middle"
          fontSize="48"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontWeight="bold"
          fill="url(#goldGradient)"
          letterSpacing="-2"
        >
          BML
        </text>

        {/* Full Company Name */}
        <text
          x="50%"
          y="88%"
          dominantBaseline="central"
          textAnchor="middle"
          fontSize="16"
          fontFamily="'PT Sans', sans-serif"
          fontWeight="bold"
          fill="url(#goldGradient)"
          letterSpacing="3"
        >
          BML EVENTS
        </text>
      </g>
    </svg>
  );
}
