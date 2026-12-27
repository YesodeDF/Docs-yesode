export type ViewerRole = 'anonymous' | 'member' | 'admin';

export interface ViewerPrincipal {
  readonly role: ViewerRole;
  readonly issuer?: string;
  readonly subject?: string;
  readonly email?: string;
  readonly scopes: readonly string[];
  readonly authenticated: boolean;
}

export const ANONYMOUS_VIEWER: ViewerPrincipal = Object.freeze({
  role: 'anonymous',
  scopes: [],
  authenticated: false,
});

export function roleRank(role: ViewerRole): number {
  switch (role) {
    case 'anonymous':
      return 0;
    case 'member':
      return 1;
    case 'admin':
      return 2;
  }
}

export function isPreviewRole(value: unknown): value is Exclude<ViewerRole, 'admin'> {
  return value === 'anonymous' || value === 'member';
}
