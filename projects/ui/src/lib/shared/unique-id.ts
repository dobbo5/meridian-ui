let count = 0;

export function uniqueId(prefix: string): string {
  return `${prefix}-${++count}`;
}
