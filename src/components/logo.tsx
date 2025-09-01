import Image, { type ImageProps } from 'next/image';
import { cn } from '@/lib/utils';

export function Logo(props: Omit<ImageProps, 'src' | 'alt' | 'priority'>) {
  const { className, ...rest } = props;
  return (
    <Image
      src="https://storage.googleapis.com/stedi-assets/bml-events/logo.png"
      alt="BML Events Logo"
      width={1000}
      height={1000}
      priority
      className={cn(className)}
      {...rest}
    />
  );
}
