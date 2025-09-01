import { cn } from '@/lib/utils';

export function Logo(props: React.SVGProps<SVGSVGElement>) {
  const { className, ...rest } = props;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      className={cn('fill-current', className)}
      {...rest}
    >
      <g>
        <path d="M20,20 h60 v60 h-60 z" fill="none" stroke="currentColor" strokeWidth="4" />
        <text
          x="50%"
          y="58%"
          dominantBaseline="middle"
          textAnchor="middle"
          fontSize="40"
          fontFamily="serif"
          fontWeight="bold"
        >
          BML
        </text>
      </g>
    </svg>
  );
}
