export interface AuthDecision {
  status: 200 | 403;
  allowed: boolean;
}

export function authorizeAdminAction(role: string): AuthDecision {
  if (role === 'admin' || role === 'owner') {
    return { status: 200, allowed: true };
  }
  return { status: 403, allowed: false };
}
