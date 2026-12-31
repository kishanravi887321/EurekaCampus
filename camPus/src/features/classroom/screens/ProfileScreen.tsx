import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { LocalTestSession } from '@/features/auth/types';
import { PageHeading } from '../components/PageHeading';

type ProfileScreenProps = {
  session: LocalTestSession;
  onLogout: () => void;
};

export function ProfileScreen({ session, onLogout }: ProfileScreenProps) {
  return (
    <View>
      <PageHeading
        eyebrow="ACCOUNT"
        title="Profile"
        description="Your local test session."
      />

      <View style={styles.card}>
        <ProfileRow label="Role" value={session.role === 'student' ? 'Student' : 'Faculty'} />
        <ProfileRow label="Organization ID" value={session.organizationId} />
        <ProfileRow label="Email" value={session.email ?? 'Google test login'} />
        <ProfileRow label="Sign-in mode" value="Local testing" />
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={onLogout}
        style={({ pressed }) => [styles.logoutButton, pressed && styles.logoutPressed]}
      >
        <Text style={styles.logoutText}>Log out</Text>
      </Pressable>
    </View>
  );
}

type ProfileRowProps = {
  label: string;
  value: string;
};

function ProfileRow({ label, value }: ProfileRowProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text selectable style={styles.rowValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E5EAF2',
    borderRadius: 18,
    borderWidth: 1,
    paddingHorizontal: 16,
  },
  row: {
    borderBottomColor: '#EDF0F5',
    borderBottomWidth: 1,
    gap: 6,
    paddingVertical: 14,
  },
  rowLabel: {
    color: '#7B899E',
    fontSize: 11,
    fontWeight: '600',
  },
  rowValue: {
    color: '#172B4D',
    fontSize: 13,
    fontWeight: '600',
  },
  logoutButton: {
    alignItems: 'center',
    backgroundColor: '#1B47DB',
    borderRadius: 12,
    justifyContent: 'center',
    marginTop: 18,
    minHeight: 48,
  },
  logoutPressed: {
    backgroundColor: '#1539B5',
  },
  logoutText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
