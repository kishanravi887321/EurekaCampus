export type CampusRole = 'student' | 'faculty';

export type LoginCredentials = {
  organizationId: string;
  email: string;
  password: string;
  role: CampusRole;
};

export type LoginFeedback = {
  tone: 'error' | 'info';
  message: string;
};
