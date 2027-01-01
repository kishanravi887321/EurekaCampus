import type { CampusRole, LoginCredentials } from './types';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateOrganizationId(organizationId: string): string | null {
  return organizationId.trim() ? null : 'Enter your organization ID to continue.';
}

export function validateLoginCredentials(credentials: LoginCredentials): string | null {
  const organizationError = validateOrganizationId(credentials.organizationId);
  if (organizationError) {
    return organizationError;
  }

  if (!credentials.email.trim()) {
    return 'Enter your email address.';
  }
  if (!EMAIL_PATTERN.test(credentials.email.trim())) {
    return 'Enter a valid email address.';
  }
  if (!credentials.password) {
    return 'Enter your password.';
  }
  if (!isCampusRole(credentials.role)) {
    return 'Choose whether you are signing in as a student or faculty member.';
  }

  return null;
}

function isCampusRole(role: CampusRole): boolean {
  return role === 'student' || role === 'faculty';
}
