import { useState, type PropsWithChildren } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { LocalTestSession } from '@/features/auth/types';
import { BottomNavigation } from './BottomNavigation';
import { SideDrawer } from './SideDrawer';
import type { CampusPage } from '../types';

type CampusShellProps = PropsWithChildren<{
  activePage: CampusPage;
  session: LocalTestSession;
  onLogout: () => void;
  onSelectPage: (page: CampusPage) => void;
}>;

export function CampusShell({
  activePage,
  session,
  onLogout,
  onSelectPage,
  children,
}: CampusShellProps) {
  const [drawerVisible, setDrawerVisible] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.app}>
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Open navigation menu"
            onPress={() => setDrawerVisible(true)}
            style={styles.menuButton}
          >
            <View style={styles.menuLines}>
              <View style={styles.menuLine} />
              <View style={styles.menuLine} />
              <View style={styles.menuLine} />
            </View>
          </Pressable>
          <Text style={styles.headerTitle}>Silver Eureka</Text>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {(session.email?.[0] ?? session.role[0]).toUpperCase()}
            </Text>
          </View>
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.pageContent}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>

        <BottomNavigation activePage={activePage} onSelectPage={onSelectPage} />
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
    backgroundColor: '#F3F6FB',
    flex: 1,
  },
  app: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderBottomColor: '#E7ECF3',
    borderBottomWidth: 1,
    flexDirection: 'row',
    height: 60,
    paddingHorizontal: 16,
  },
  menuButton: {
    alignItems: 'center',
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  menuLines: {
    gap: 4,
  },
  menuLine: {
    backgroundColor: '#172B4D',
    borderRadius: 2,
    height: 2,
    width: 19,
  },
  headerTitle: {
    color: '#172B4D',
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    marginLeft: 8,
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: '#EAF0FF',
    borderRadius: 18,
    height: 36,
    justifyContent: 'center',
    width: 36,
  },
  avatarText: {
    color: '#1B47DB',
    fontSize: 14,
    fontWeight: '700',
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
});
