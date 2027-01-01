export type CampusRole = 'student' | 'faculty';

export type LoginCredentials = {
  organizationId: string;
  email: string;
  password: string;
  role: CampusRole;
};

export type LocalTestSession = {
  organizationId: string;
  email: string | null;
  role: CampusRole;
  method: 'email' | 'google';
};

export type LoginFeedback = {
  tone: 'error';
  message: string;
};
