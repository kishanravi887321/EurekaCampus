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

type DrawerPage = Exclude<CampusPage, 'reminders'>;

const items: { page: DrawerPage; label: string }[] = [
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
  const drawerWidth = Math.min(Math.max(width * 0.42, 168), 220);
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
            <Text numberOfLines={1} style={styles.brandName}>
              Silver Eureka
            </Text>
            <Text numberOfLines={1} style={styles.brandCaption}>
              CAMPUS
            </Text>
          </View>
        </View>

        <View style={styles.accountCard}>
          <View style={styles.roleBadge}>
            <Text style={styles.roleBadgeText}>{roleLabel}</Text>
          </View>
          <Text numberOfLines={1} style={styles.organization}>
            {session.organizationId}
          </Text>
          {session.email && (
            <Text numberOfLines={1} style={styles.emailText}>
              {session.email}
            </Text>
          )}
        </View>

        <View style={styles.menu}>
          {items.map((item) => {
            const active = activePage === item.page;
            const color = active ? '#1D4ED8' : '#64748B';

            return (
              <Pressable
                key={item.page}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                onPress={() => {
                  onSelectPage(item.page);
                  onClose();
                }}
                style={({ pressed }) => [
                  styles.menuItem,
                  active && styles.menuItemActive,
                  pressed && !active && styles.menuItemPressed,
                ]}
              >
                {active && <View style={styles.activeAccent} />}
                <SymbolView name={icons[item.page]} size={18} tintColor={color} />
                <Text numberOfLines={1} style={[styles.menuLabel, active && styles.menuLabelActive]}>
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={onLogout}
          style={({ pressed }) => [styles.logoutButton, pressed && styles.logoutButtonPressed]}
        >
          <SymbolView
            name={{ ios: 'rectangle.portrait.and.arrow.right', android: 'logout', web: 'logout' }}
            size={18}
            tintColor="#DC2626"
          />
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
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
  },
  drawer: {
    backgroundColor: '#FFFFFF',
    borderBottomRightRadius: 20,
    borderTopRightRadius: 20,
    elevation: 14,
    height: '100%',
    paddingHorizontal: 14,
    paddingTop: 22,
    shadowColor: '#1E3A8A',
    shadowOffset: { width: 4, height: 0 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
  },
  drawerHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 9,
    marginBottom: 18,
  },
  logo: {
    alignItems: 'center',
    backgroundColor: '#1D4ED8',
    borderRadius: 10,
    height: 32,
    justifyContent: 'center',
    width: 32,
  },
  logoText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  brand: {
    flex: 1,
    gap: 2,
  },
  brandName: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  brandCaption: {
    color: '#64748B',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
  },
  accountCard: {
    backgroundColor: '#F4F7FC',
    borderColor: '#E2E8F0',
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 16,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  roleBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#EEF4FF',
    borderColor: '#BFDBFE',
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  roleBadgeText: {
    color: '#1D4ED8',
    fontSize: 10,
    fontWeight: '700',
  },
  organization: {
    color: '#0F172A',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 7,
  },
  emailText: {
    color: '#64748B',
    fontSize: 10,
    marginTop: 2,
  },
  menu: {
    gap: 4,
  },
  menuItem: {
    alignItems: 'center',
    borderRadius: 10,
    flexDirection: 'row',
    gap: 10,
    minHeight: 42,
    overflow: 'hidden',
    paddingHorizontal: 10,
    position: 'relative',
  },
  menuItemActive: {
    backgroundColor: '#EEF4FF',
  },
  menuItemPressed: {
    backgroundColor: '#F8FAFC',
  },
  activeAccent: {
    backgroundColor: '#1D4ED8',
    borderRadius: 4,
    height: 18,
    left: 0,
    position: 'absolute',
    width: 3,
  },
  menuLabel: {
    color: '#475569',
    flex: 1,
    fontSize: 13,
    fontWeight: '500',
  },
  menuLabelActive: {
    color: '#1D4ED8',
    fontWeight: '700',
  },
  logoutButton: {
    alignItems: 'center',
    borderRadius: 10,
    borderTopColor: '#E2E8F0',
    borderTopWidth: 1,
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
    marginTop: 'auto',
    paddingHorizontal: 10,
    paddingVertical: 12,
  },
  logoutButtonPressed: {
    backgroundColor: '#FEF2F2',
  },
  logoutText: {
    color: '#DC2626',
    fontSize: 13,
    fontWeight: '600',
  },
});
