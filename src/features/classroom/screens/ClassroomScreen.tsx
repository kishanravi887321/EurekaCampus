import { useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { SymbolView } from 'expo-symbols';

import type { LocalTestSession } from '@/features/auth/types';
import { AddClassroomModal } from '../components/AddClassroomModal';
import { CampusShell } from '../components/CampusShell';
import { ClassroomsScreen } from './ClassroomsScreen';
import { OverviewScreen } from './OverviewScreen';
import { ProfileScreen } from './ProfileScreen';
import { RemindersScreen } from './RemindersScreen';
import { ScheduleScreen } from './ScheduleScreen';
import type { CampusPage, ClassroomItem } from '../types';

type ClassroomScreenProps = {
  session: LocalTestSession;
  onLogout: () => void;
};

export default function ClassroomScreen({ session, onLogout }: ClassroomScreenProps) {
  const [activePage, setActivePage] = useState<CampusPage>('classrooms');
  const [classrooms, setClassrooms] = useState<ClassroomItem[]>([]);
  const [addModalVisible, setAddModalVisible] = useState(false);

  const handleAddClassroom = (classroom: ClassroomItem) => {
    setClassrooms((current) => [classroom, ...current]);
  };

  let pageContent;
  switch (activePage) {
    case 'classrooms':
      pageContent = <ClassroomsScreen classrooms={classrooms} />;
      break;
    case 'reminders':
      pageContent = <RemindersScreen />;
      break;
    case 'schedule':
      pageContent = <ScheduleScreen />;
      break;
    case 'profile':
      pageContent = <ProfileScreen session={session} onLogout={onLogout} />;
      break;
    default:
      pageContent = (
        <OverviewScreen
          role={session.role}
          classroomCount={classrooms.length}
          onNavigate={setActivePage}
        />
      );
  }

  const floatingClassroomButton =
    activePage === 'classrooms' ? (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Add classroom"
        onPress={() => setAddModalVisible(true)}
        style={({ pressed }) => [styles.fab, pressed && styles.fabPressed]}
      >
        <SymbolView
          name={{ ios: 'plus', android: 'add', web: 'add' }}
          size={20}
          tintColor="#FFFFFF"
        />
        <Text style={styles.fabText}>Add Classroom</Text>
      </Pressable>
    ) : undefined;

  return (
    <>
      <CampusShell
        activePage={activePage}
        session={session}
        floatingAction={floatingClassroomButton}
        onLogout={onLogout}
        onSelectPage={setActivePage}
      >
        {pageContent}
      </CampusShell>

      <AddClassroomModal
        visible={addModalVisible}
        defaultMode={session.role === 'faculty' ? 'create' : 'join'}
        onClose={() => setAddModalVisible(false)}
        onAddClassroom={handleAddClassroom}
      />
    </>
  );
}

const styles = StyleSheet.create({
  fab: {
    alignItems: 'center',
    backgroundColor: '#1D4ED8',
    borderRadius: 999,
    elevation: 8,
    flexDirection: 'row',
    gap: 8,
    height: 52,
    justifyContent: 'center',
    paddingHorizontal: 20,
    shadowColor: '#1D4ED8',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.32,
    shadowRadius: 14,
  },
  fabPressed: {
    backgroundColor: '#1E40AF',
    transform: [{ scale: 0.98 }],
  },
  fabText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: -0.1,
  },
});
