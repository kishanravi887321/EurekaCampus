import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import type { CampusPage } from '../types';

type BottomNavigationProps = {
  activePage: CampusPage;
  onSelectPage: (page: CampusPage) => void;
};

const items: { page: CampusPage; label: string }[] = [
  { page: 'home', label: 'Home' },
  { page: 'classrooms', label: 'Classrooms' },
  { page: 'reminders', label: 'Reminders' },
  { page: 'profile', label: 'Profile' },
];

const icons = {
  home: { ios: 'house.fill', android: 'home', web: 'home' },
  classrooms: { ios: 'square.grid.2x2.fill', android: 'grid_view', web: 'grid_view' },
  reminders: { ios: 'alarm', android: 'alarm', web: 'alarm' },
  schedule: { ios: 'calendar', android: 'calendar_month', web: 'calendar_month' },
  profile: { ios: 'person.crop.circle.fill', android: 'person', web: 'person' },
} as const;

export function BottomNavigation({ activePage, onSelectPage }: BottomNavigationProps) {
  return (
    <View style={styles.bar}>
      {items.map((item) => {
        const active = activePage === item.page;
        const color = active ? '#1D4ED8' : '#7A869A';

        return (
          <Pressable
            key={item.page}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            onPress={() => onSelectPage(item.page)}
            style={({ pressed }) => [styles.item, pressed && styles.itemPressed]}
          >
            <View style={[styles.indicator, active && styles.indicatorActive]} />
            <SymbolView name={icons[item.page]} size={21} tintColor={color} />
            <Text style={[styles.label, active && styles.labelActive]}>{item.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: '#FFFFFF',
    borderTopColor: '#E8EDF5',
    borderTopWidth: 1,
    flexDirection: 'row',
    height: 62,
    paddingHorizontal: 8,
  },
  item: {
    alignItems: 'center',
    flex: 1,
    gap: 4,
    justifyContent: 'center',
    position: 'relative',
  },
  itemPressed: {
    opacity: 0.7,
  },
  indicator: {
    backgroundColor: 'transparent',
    borderBottomLeftRadius: 2,
    borderBottomRightRadius: 2,
    height: 2.5,
    position: 'absolute',
    top: 0,
    width: 36,
  },
  indicatorActive: {
    backgroundColor: '#1D4ED8',
  },
  label: {
    color: '#7A869A',
    fontSize: 11,
    fontWeight: '500',
  },
  labelActive: {
    color: '#1D4ED8',
    fontWeight: '600',
  },
});
