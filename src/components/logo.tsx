import Image, { type ImageProps } from 'next/image';
import { cn } from '@/lib/utils';

const logoImage = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAA+gAAAPoAQMAAABiOEXKAAAAA1BMVEU0NDQ0NDT+9KUBAAAAAXRSTlMAQObYZgAAADlJREFUeJztwQEBAAAAgiD/r25IQAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD2A1+AAAEa+3NRAAAAAElFTkSuQmCC';

export function Logo(props: Omit<ImageProps, 'src' | 'alt' | 'priority'>) {
  const { className, ...rest } = props;
  return (
    <Image
      src={logoImage}
      alt="BML Events Logo"
      width={1000}
      height={1000}
      priority
      className={cn(className)}
      {...rest}
    />
  );
}
