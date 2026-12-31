import { useState } from 'react';

import type { LocalTestSession } from '@/features/auth/types';
import { CampusShell } from '../components/CampusShell';
import { ClassroomsScreen } from './ClassroomsScreen';
import { OverviewScreen } from './OverviewScreen';
import { ProfileScreen } from './ProfileScreen';
import { ScheduleScreen } from './ScheduleScreen';
import type { CampusPage } from '../types';

type ClassroomScreenProps = {
  session: LocalTestSession;
  onLogout: () => void;
};

export default function ClassroomScreen({ session, onLogout }: ClassroomScreenProps) {
  const [activePage, setActivePage] = useState<CampusPage>('classrooms');

  let pageContent;
  switch (activePage) {
    case 'classrooms':
      pageContent = <ClassroomsScreen />;
      break;
    case 'schedule':
      pageContent = <ScheduleScreen />;
      break;
    case 'profile':
      pageContent = <ProfileScreen session={session} onLogout={onLogout} />;
      break;
    default:
      pageContent = (
        <OverviewScreen role={session.role} onNavigate={setActivePage} />
      );
  }

  return (
    <CampusShell
      activePage={activePage}
      session={session}
      onLogout={onLogout}
      onSelectPage={setActivePage}
    >
      {pageContent}
    </CampusShell>
  );
}
