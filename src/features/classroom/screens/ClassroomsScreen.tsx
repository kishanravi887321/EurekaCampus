import { StyleSheet, Text, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { EmptyState } from '../components/EmptyState';
import { PageHeading } from '../components/PageHeading';
import type { ClassroomItem } from '../types';

type ClassroomsScreenProps = {
  classrooms: ClassroomItem[];
};

export function ClassroomsScreen({ classrooms }: ClassroomsScreenProps) {
  return (
    <View>
      <PageHeading
        eyebrow="LEARNING"
        title="Classrooms"
        description="Your campus learning spaces."
      />

      {classrooms.length === 0 ? (
        <EmptyState
          title="No classrooms yet"
          description="Tap Add Classroom below to join with a class code or create a new space."
          iconName={{ ios: 'book.closed.fill', android: 'school', web: 'school' }}
        />
      ) : (
        <View style={styles.list}>
          {classrooms.map((classroom) => (
            <View key={classroom.id} style={styles.card}>
              <View style={[styles.accentBar, { backgroundColor: classroom.accentColor }]} />
              <View style={styles.cardBody}>
                <View style={styles.cardTop}>
                  <View style={styles.cardIcon}>
                    <SymbolView
                      name={{ ios: 'book.closed.fill', android: 'school', web: 'school' }}
                      size={20}
                      tintColor="#1D4ED8"
                    />
                  </View>
                  <View style={styles.codeBadge}>
                    <Text style={styles.codeText}>{classroom.code}</Text>
                  </View>
                </View>

                <Text style={styles.cardTitle}>{classroom.name}</Text>
                <Text style={styles.cardSubject}>{classroom.subject}</Text>
              </View>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: 14,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderColor: '#DBEAFE',
    borderRadius: 20,
    borderWidth: 1,
    elevation: 3,
    overflow: 'hidden',
    shadowColor: '#1E3A8A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
  },
  accentBar: {
    height: 6,
    width: '100%',
  },
  cardBody: {
    padding: 18,
  },
  cardTop: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  cardIcon: {
    alignItems: 'center',
    backgroundColor: '#EEF4FF',
    borderRadius: 12,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  codeBadge: {
    backgroundColor: '#EEF4FF',
    borderColor: '#BFDBFE',
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  codeText: {
    color: '#1D4ED8',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  cardTitle: {
    color: '#0F172A',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  cardSubject: {
    color: '#64748B',
    fontSize: 13,
    marginTop: 4,
  },
});
