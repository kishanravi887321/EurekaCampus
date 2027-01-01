export type CampusPage = 'home' | 'classrooms' | 'reminders' | 'schedule' | 'profile';

export type ClassroomItem = {
  id: string;
  name: string;
  subject: string;
  code: string;
  accentColor: string;
};
