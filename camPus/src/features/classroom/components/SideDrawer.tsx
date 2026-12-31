import { useEffect, useState } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { SymbolView } from 'expo-symbols';

import type { LocalTestSession } from '@/features/auth/types';
import type { CampusPage } from '../types';

type SideDrawerProps = {
  visible: boolean;
  activePage: CampusPage;
  session: LocalTestSession;
  onClose: () => void;
  onLogout: () => void;
  onSelectPage: (page: CampusPage) => void;
};

const items: { page: CampusPage; label: string }[] = [
  { page: 'home', label: 'Home' },
  { page: 'classrooms', label: 'Classrooms' },
  { page: 'schedule', label: 'Schedule' },
  { page: 'profile', label: 'Profile' },
];

const icons = {
  home: { ios: 'house.fill', android: 'home', web: 'home' },
  classrooms: { ios: 'square.grid.2x2.fill', android: 'grid_view', web: 'grid_view' },
  schedule: { ios: 'calendar', android: 'calendar_month', web: 'calendar_month' },
  profile: { ios: 'person.crop.circle.fill', android: 'person', web: 'person' },
} as const;

export function SideDrawer({
  visible,
  activePage,
  session,
  onClose,
  onLogout,
  onSelectPage,
}: SideDrawerProps) {
  const { width } = useWindowDimensions();
  const drawerWidth = Math.min(width * 0.84, 320);
  const [translateX] = useState(() => new Animated.Value(-drawerWidth));

  useEffect(() => {
    if (visible) {
      translateX.setValue(-drawerWidth);
      Animated.timing(translateX, {
        toValue: 0,
        duration: 220,
        useNativeDriver: true,
      }).start();
    }
  }, [drawerWidth, translateX, visible]);

  if (!visible) {
    return null;
  }

  const roleLabel = session.role === 'student' ? 'Student' : 'Faculty';

  return (
    <View style={styles.overlay}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Close navigation menu"
        onPress={onClose}
        style={styles.backdrop}
      />
      <Animated.View
        style={[
          styles.drawer,
          { width: drawerWidth, transform: [{ translateX }] },
        ]}
      >
        <View style={styles.drawerHeader}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>S</Text>
          </View>
          <View style={styles.brand}>
            <Text style={styles.brandName}>Silver Eureka</Text>
            <Text style={styles.brandCaption}>CLASSROOM</Text>
          </View>
        </View>

        <View style={styles.accountCard}>
          <Text style={styles.accountRole}>{roleLabel} workspace</Text>
          <Text numberOfLines={1} style={styles.organization}>
            {session.organizationId}
          </Text>
        </View>

        <View style={styles.menu}>
          {items.map((item) => {
            const active = activePage === item.page;
            const color = active ? '#1B47DB' : '#64748B';

            return (
              <Pressable
                key={item.page}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                onPress={() => {
                  onSelectPage(item.page);
                  onClose();
                }}
                style={[styles.menuItem, active && styles.menuItemActive]}
              >
                <SymbolView name={icons[item.page]} size={20} tintColor={color} />
                <Text style={[styles.menuLabel, active && styles.menuLabelActive]}>
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={onLogout}
          style={styles.logoutButton}
        >
          <Text style={styles.logoutText}>Log out</Text>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFill,
    flexDirection: 'row',
    zIndex: 20,
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(20, 37, 68, 0.34)',
  },
  drawer: {
    backgroundColor: '#FFFFFF',
    borderBottomRightRadius: 22,
    borderTopRightRadius: 22,
    elevation: 12,
    height: '100%',
    paddingHorizontal: 20,
    paddingTop: 26,
    shadowColor: '#172B4D',
    shadowOffset: { width: 5, height: 0 },
    shadowOpacity: 0.12,
    shadowRadius: 18,
  },
  drawerHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 11,
    marginBottom: 28,
  },
  logo: {
    alignItems: 'center',
    backgroundColor: '#1B47DB',
    borderRadius: 11,
    height: 38,
    justifyContent: 'center',
    width: 38,
  },
  logoText: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '700',
  },
  brand: {
    gap: 3,
  },
  brandName: {
    color: '#172B4D',
    fontSize: 15,
    fontWeight: '700',
  },
  brandCaption: {
    color: '#8794A8',
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 1.1,
  },
  accountCard: {
    backgroundColor: '#F3F6FB',
    borderRadius: 13,
    marginBottom: 23,
    paddingHorizontal: 13,
    paddingVertical: 12,
  },
  accountRole: {
    color: '#172B4D',
    fontSize: 12,
    fontWeight: '700',
  },
  organization: {
    color: '#738199',
    fontSize: 11,
    marginTop: 5,
  },
  menu: {
    gap: 7,
  },
  menuItem: {
    alignItems: 'center',
    borderRadius: 12,
    flexDirection: 'row',
    gap: 13,
    minHeight: 48,
    paddingHorizontal: 12,
  },
  menuItemActive: {
    backgroundColor: '#EDF2FF',
  },
  menuLabel: {
    color: '#64748B',
    fontSize: 13,
    fontWeight: '500',
  },
  menuLabelActive: {
    color: '#1B47DB',
    fontWeight: '700',
  },
  logoutButton: {
    borderTopColor: '#E7ECF3',
    borderTopWidth: 1,
    marginTop: 'auto',
    paddingBottom: 14,
    paddingTop: 18,
  },
  logoutText: {
    color: '#B42318',
    fontSize: 13,
    fontWeight: '600',
  },
});
