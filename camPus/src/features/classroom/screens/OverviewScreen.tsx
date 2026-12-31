import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { PageHeading } from '../components/PageHeading';
import type { CampusPage } from '../types';

type OverviewScreenProps = {
  role: string;
  onNavigate: (page: CampusPage) => void;
};

export function OverviewScreen({ role, onNavigate }: OverviewScreenProps) {
  const roleLabel = role === 'student' ? 'student' : 'faculty';

  return (
    <View>
      <PageHeading
        eyebrow="OVERVIEW"
        title="Welcome to class"
        description={`Your ${roleLabel} workspace.`}
      />

      <View style={styles.actions}>
        <Pressable
          onPress={() => onNavigate('classrooms')}
          style={({ pressed }) => [styles.actionCard, pressed && styles.actionPressed]}
        >
          <View style={styles.icon}>
            <SymbolView
              name={{ ios: 'square.grid.2x2.fill', android: 'grid_view', web: 'grid_view' }}
              size={22}
              tintColor="#1B47DB"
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
              tintColor="#1B47DB"
            />
          </View>
          <Text style={styles.actionTitle}>Schedule</Text>
          <Text style={styles.actionHint}>View your timetable</Text>
        </Pressable>
      </View>

      <View style={styles.updates}>
        <Text style={styles.updatesTitle}>Class updates</Text>
        <Text style={styles.updatesText}>Your classroom updates will appear here.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  actionCard: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E5EAF2',
    borderRadius: 18,
    borderWidth: 1,
    flex: 1,
    minHeight: 150,
    padding: 16,
  },
  actionPressed: {
    backgroundColor: '#F7F9FF',
  },
  icon: {
    alignItems: 'center',
    backgroundColor: '#EDF2FF',
    borderRadius: 12,
    height: 40,
    justifyContent: 'center',
    marginBottom: 14,
    width: 40,
  },
  actionTitle: {
    color: '#172B4D',
    fontSize: 14,
    fontWeight: '700',
  },
  actionHint: {
    color: '#7B899E',
    fontSize: 11,
    lineHeight: 16,
    marginTop: 5,
  },
  updates: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E5EAF2',
    borderRadius: 18,
    borderWidth: 1,
    minHeight: 125,
    padding: 18,
  },
  updatesTitle: {
    color: '#172B4D',
    fontSize: 14,
    fontWeight: '700',
  },
  updatesText: {
    color: '#7B899E',
    fontSize: 12,
    marginTop: 15,
  },
});
