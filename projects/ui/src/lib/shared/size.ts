export type MrdSize = 'small' | 'medium' | 'large';

/** PrimeNG has no name for its default size. */
export function toPrimeSize(size: MrdSize): 'small' | 'large' | undefined {
  return size === 'medium' ? undefined : size;
}
