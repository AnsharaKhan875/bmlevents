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
          <stop offset="0%" stopColor="#E1C48F" />
          <stop offset="100%" stopColor="#B8860B" />
        </linearGradient>
      </defs>
      <g>
        {/* Abstract Mark */}
        <path 
          fillRule="evenodd" 
          clipRule="evenodd" 
          d="M45,30 Q50,20 80,25 C110,30 115,40 115,60 S110,90 80,95 Q50,100 45,90 V30 Z M55,40 V80 Q58,85 80,85 C95,85 105,80 105,60 S95,35 80,35 Q58,35 55,40 Z" 
          fill="url(#goldGradient)"
        />
        <path 
          d="M80,58 L115,95 L115,25 L80,58 Z" 
          fill="url(#goldGradient)"
        />
        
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
