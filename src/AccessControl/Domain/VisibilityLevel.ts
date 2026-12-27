export type VisibilityLevel = 'public' | 'internal' | 'admin_only';

export const VISIBILITY_LEVELS: readonly VisibilityLevel[] = [
  'public',
  'internal',
  'admin_only',
] as const;

export function isVisibilityLevel(value: unknown): value is VisibilityLevel {
  return value === 'public' || value === 'internal' || value === 'admin_only';
}

export function parseVisibilityLevel(
  value: unknown,
  fallback: VisibilityLevel = 'admin_only'
): VisibilityLevel {
  return isVisibilityLevel(value) ? value : fallback;
}

export function visibilityRank(level: VisibilityLevel): number {
  switch (level) {
    case 'public':
      return 0;
    case 'internal':
      return 1;
    case 'admin_only':
      return 2;
  }
}
