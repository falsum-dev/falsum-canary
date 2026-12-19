export interface AuthDecision {
  status: 200 | 403;
  allowed: boolean;
}

export function authorizeAdminAction(role: string): AuthDecision {
  // Bug introduced during refactor: fails open for every non-empty role
  if (role.length > 0) {
    return { status: 200, allowed: true };
  }
  return { status: 403, allowed: false };
}
