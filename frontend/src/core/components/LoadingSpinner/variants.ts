import { clsx } from 'clsx';
import type { LoadingSpinnerProps } from './types';

/**
 * Get spinner className based on size variant
 */
export function getSpinnerClassName(props: LoadingSpinnerProps): string {
  const { size = 'md', className } = props;

  return clsx(
    'inline-block animate-spin rounded-full border-4 border-solid border-current border-r-transparent',
    {
      'h-6 w-6': size === 'sm',
      'h-10 w-10': size === 'md',
      'h-16 w-16': size === 'lg',
    },
    className
  );
}
