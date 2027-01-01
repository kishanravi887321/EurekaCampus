import { useState, type PropsWithChildren, type ReactNode } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SymbolView } from 'expo-symbols';

import type { LocalTestSession } from '@/features/auth/types';
import { BottomNavigation } from './BottomNavigation';
import { NotificationsModal } from './NotificationsModal';
import { SideDrawer } from './SideDrawer';
import type { CampusPage } from '../types';

type CampusShellProps = PropsWithChildren<{
  activePage: CampusPage;
  session: LocalTestSession;
  floatingAction?: ReactNode;
  onLogout: () => void;
  onSelectPage: (page: CampusPage) => void;
}>;

export function CampusShell({
  activePage,
  session,
  floatingAction,
  onLogout,
  onSelectPage,
  children,
}: CampusShellProps) {
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [notificationsVisible, setNotificationsVisible] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);

  const handleOpenNotifications = () => {
    setNotificationsVisible(true);
    setHasUnread(false);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.app}>
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Open navigation menu"
            onPress={() => setDrawerVisible(true)}
            style={({ pressed }) => [styles.iconButton, pressed && styles.iconButtonPressed]}
          >
            <View style={styles.menuLines}>
              <View style={styles.menuLine} />
              <View style={styles.menuLine} />
              <View style={styles.menuLine} />
            </View>
          </Pressable>

          <Text style={styles.headerTitle}>Silver Eureka</Text>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Open notifications"
            onPress={handleOpenNotifications}
            style={({ pressed }) => [
              styles.iconButton,
              pressed && styles.iconButtonPressed,
            ]}
          >
            <View style={styles.bellWrap}>
              <SymbolView
                name={{ ios: 'bell', android: 'notifications_none', web: 'notifications_none' }}
                size={22}
                tintColor="#0F172A"
              />
              {hasUnread && <View style={styles.notificationDot} />}
            </View>
          </Pressable>
        </View>

        <View style={styles.body}>
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={[
              styles.pageContent,
              floatingAction ? styles.pageContentWithFab : undefined,
            ]}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {children}
          </ScrollView>

          {floatingAction && (
            <View pointerEvents="box-none" style={styles.fabContainer}>
              {floatingAction}
            </View>
          )}
        </View>

        <BottomNavigation activePage={activePage} onSelectPage={onSelectPage} />

        <NotificationsModal
          visible={notificationsVisible}
          onClose={() => setNotificationsVisible(false)}
        />

        <SideDrawer
          visible={drawerVisible}
          activePage={activePage}
          session={session}
          onClose={() => setDrawerVisible(false)}
          onLogout={onLogout}
          onSelectPage={onSelectPage}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  app: {
    backgroundColor: '#F4F7FC',
    flex: 1,
  },
  header: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderBottomColor: '#E8EDF5',
    borderBottomWidth: 1,
    flexDirection: 'row',
    height: 58,
    paddingHorizontal: 14,
  },
  iconButton: {
    alignItems: 'center',
    borderRadius: 20,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  iconButtonPressed: {
    backgroundColor: '#F1F5F9',
  },
  menuLines: {
    gap: 4.5,
  },
  menuLine: {
    backgroundColor: '#0F172A',
    borderRadius: 1.5,
    height: 1.8,
    width: 19,
  },
  headerTitle: {
    color: '#0F172A',
    flex: 1,
    fontSize: 17,
    fontWeight: '600',
    letterSpacing: -0.2,
    marginLeft: 10,
  },
  bellWrap: {
    alignItems: 'center',
    height: 24,
    justifyContent: 'center',
    position: 'relative',
    width: 24,
  },
  notificationDot: {
    backgroundColor: '#1D4ED8',
    borderColor: '#FFFFFF',
    borderRadius: 4,
    borderWidth: 1.5,
    height: 8,
    position: 'absolute',
    right: 1,
    top: 1,
    width: 8,
  },
  body: {
    flex: 1,
    position: 'relative',
  },
  scroll: {
    flex: 1,
  },
  pageContent: {
    alignSelf: 'center',
    flexGrow: 1,
    maxWidth: 960,
    paddingHorizontal: 20,
    paddingVertical: 24,
    width: '100%',
  },
  pageContentWithFab: {
    paddingBottom: 96,
  },
  fabContainer: {
    alignItems: 'flex-end',
    bottom: 18,
    left: 20,
    position: 'absolute',
    right: 20,
    zIndex: 6,
  },
});
