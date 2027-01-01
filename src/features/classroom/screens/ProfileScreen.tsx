import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import type { LocalTestSession } from '@/features/auth/types';
import { PageHeading } from '../components/PageHeading';

type ProfileScreenProps = {
  session: LocalTestSession;
  onLogout: () => void;
};

export function ProfileScreen({ session, onLogout }: ProfileScreenProps) {
  const roleLabel = session.role === 'student' ? 'Student' : 'Faculty';
  const initials = (session.email?.[0] ?? session.role[0]).toUpperCase();

  return (
    <View>
      <PageHeading
        eyebrow="ACCOUNT"
        title="Profile"
        description="Your Silver Eureka campus account."
      />

      <View style={styles.hero}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>
        <View style={styles.heroInfo}>
          <Text numberOfLines={1} style={styles.heroEmail}>
            {session.email ?? 'Google Campus Account'}
          </Text>
          <View style={styles.rolePill}>
            <Text style={styles.rolePillText}>{roleLabel}</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <ProfileRow label="Role" value={roleLabel} />
        <ProfileRow label="Organization ID" value={session.organizationId} />
        <ProfileRow label="Email" value={session.email ?? 'Google test login'} />
        <ProfileRow label="Sign-in mode" value="Local testing" isLast />
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={onLogout}
        style={({ pressed }) => [styles.logoutButton, pressed && styles.logoutPressed]}
      >
        <SymbolView
          name={{ ios: 'rectangle.portrait.and.arrow.right', android: 'logout', web: 'logout' }}
          size={18}
          tintColor="#FFFFFF"
        />
        <Text style={styles.logoutText}>Log out</Text>
      </Pressable>
    </View>
  );
}

type ProfileRowProps = {
  label: string;
  value: string;
  isLast?: boolean;
};

function ProfileRow({ label, value, isLast = false }: ProfileRowProps) {
  return (
    <View style={[styles.row, isLast && styles.rowLast]}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text selectable style={styles.rowValue}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: '#DBEAFE',
    borderRadius: 20,
    borderWidth: 1,
    elevation: 2,
    flexDirection: 'row',
    gap: 14,
    marginBottom: 16,
    padding: 18,
    shadowColor: '#1E3A8A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: '#1D4ED8',
    borderRadius: 26,
    height: 52,
    justifyContent: 'center',
    width: 52,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },
  heroInfo: {
    flex: 1,
    gap: 6,
  },
  heroEmail: {
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '700',
  },
  rolePill: {
    alignSelf: 'flex-start',
    backgroundColor: '#EEF4FF',
    borderColor: '#BFDBFE',
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  rolePillText: {
    color: '#1D4ED8',
    fontSize: 11,
    fontWeight: '700',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E2E8F0',
    borderRadius: 20,
    borderWidth: 1,
    elevation: 2,
    paddingHorizontal: 18,
    shadowColor: '#1E3A8A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
  },
  row: {
    borderBottomColor: '#F1F5F9',
    borderBottomWidth: 1,
    gap: 5,
    paddingVertical: 14,
  },
  rowLast: {
    borderBottomWidth: 0,
  },
  rowLabel: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.3,
    textTransform: 'uppercase',
  },
  rowValue: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '600',
  },
  logoutButton: {
    alignItems: 'center',
    backgroundColor: '#1D4ED8',
    borderRadius: 14,
    elevation: 4,
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    marginTop: 20,
    minHeight: 50,
    shadowColor: '#1D4ED8',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.22,
    shadowRadius: 12,
  },
  logoutPressed: {
    backgroundColor: '#1E40AF',
  },
  logoutText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});
