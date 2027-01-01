import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { PageHeading } from '../components/PageHeading';
import type { CampusPage } from '../types';

type OverviewScreenProps = {
  role: string;
  classroomCount: number;
  onNavigate: (page: CampusPage) => void;
};

export function OverviewScreen({
  role,
  classroomCount,
  onNavigate,
}: OverviewScreenProps) {
  const roleLabel = role === 'student' ? 'Student' : 'Faculty';

  return (
    <View>
      <PageHeading
        eyebrow="OVERVIEW"
        title="Welcome to class"
        description={`Your ${roleLabel.toLowerCase()} workspace.`}
      />

      <View style={styles.heroCard}>
        <View style={styles.heroBadge}>
          <Text style={styles.heroBadgeText}>{roleLabel} Portal</Text>
        </View>
        <Text style={styles.heroTitle}>
          {classroomCount === 0
            ? 'Ready for a new term'
            : `${classroomCount} active ${classroomCount === 1 ? 'classroom' : 'classrooms'}`}
        </Text>
        <Text style={styles.heroSubtitle}>
          Access your classrooms, check upcoming sessions, and stay on top of campus updates.
        </Text>
      </View>

      <View style={styles.actions}>
        <Pressable
          onPress={() => onNavigate('classrooms')}
          style={({ pressed }) => [styles.actionCard, pressed && styles.actionPressed]}
        >
          <View style={styles.icon}>
            <SymbolView
              name={{ ios: 'square.grid.2x2.fill', android: 'grid_view', web: 'grid_view' }}
              size={22}
              tintColor="#1D4ED8"
            />
          </View>
          <Text style={styles.actionTitle}>Classrooms</Text>
          <Text style={styles.actionHint}>Open your class spaces</Text>
        </Pressable>

        <Pressable
          onPress={() => onNavigate('schedule')}
          style={({ pressed }) => [styles.actionCard, pressed && styles.actionPressed]}
        >
          <View style={styles.icon}>
            <SymbolView
              name={{ ios: 'calendar', android: 'calendar_month', web: 'calendar_month' }}
              size={22}
              tintColor="#1D4ED8"
            />
          </View>
          <Text style={styles.actionTitle}>Schedule</Text>
          <Text style={styles.actionHint}>View your timetable</Text>
        </Pressable>
      </View>

      <View style={styles.updates}>
        <View style={styles.updatesHeader}>
          <View style={styles.updatesIcon}>
            <SymbolView
              name={{ ios: 'sparkles', android: 'auto_awesome', web: 'auto_awesome' }}
              size={16}
              tintColor="#1D4ED8"
            />
          </View>
          <Text style={styles.updatesTitle}>Class updates</Text>
        </View>
        <Text style={styles.updatesText}>
          Your latest classroom announcements and activity will appear here.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    backgroundColor: '#1D4ED8',
    borderRadius: 22,
    elevation: 6,
    marginBottom: 18,
    padding: 20,
    shadowColor: '#1D4ED8',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.22,
    shadowRadius: 16,
  },
  heroBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    borderRadius: 999,
    marginBottom: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  heroBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  heroSubtitle: {
    color: '#DBEAFE',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 6,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  actionCard: {
    backgroundColor: '#FFFFFF',
    borderColor: '#DBEAFE',
    borderRadius: 20,
    borderWidth: 1,
    elevation: 2,
    flex: 1,
    minHeight: 148,
    padding: 18,
    shadowColor: '#1E3A8A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  actionPressed: {
    backgroundColor: '#F8FAFF',
    borderColor: '#93C5FD',
  },
  icon: {
    alignItems: 'center',
    backgroundColor: '#EEF4FF',
    borderColor: '#DBEAFE',
    borderRadius: 14,
    borderWidth: 1,
    height: 44,
    justifyContent: 'center',
    marginBottom: 14,
    width: 44,
  },
  actionTitle: {
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '700',
  },
  actionHint: {
    color: '#64748B',
    fontSize: 12,
    lineHeight: 17,
    marginTop: 5,
  },
  updates: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E2E8F0',
    borderRadius: 20,
    borderWidth: 1,
    elevation: 2,
    minHeight: 122,
    padding: 18,
    shadowColor: '#1E3A8A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
  },
  updatesHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  updatesIcon: {
    alignItems: 'center',
    backgroundColor: '#EEF4FF',
    borderRadius: 10,
    height: 30,
    justifyContent: 'center',
    width: 30,
  },
  updatesTitle: {
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '700',
  },
  updatesText: {
    color: '#64748B',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 12,
  },
});
