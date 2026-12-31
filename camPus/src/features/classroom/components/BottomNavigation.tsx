import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import type { CampusPage } from '../types';

type BottomNavigationProps = {
  activePage: CampusPage;
  onSelectPage: (page: CampusPage) => void;
};

const items: { page: CampusPage; label: string }[] = [
  { page: 'home', label: 'Home' },
  { page: 'classrooms', label: 'Classes' },
  { page: 'profile', label: 'Profile' },
];

const icons = {
  home: { ios: 'house.fill', android: 'home', web: 'home' },
  classrooms: { ios: 'square.grid.2x2.fill', android: 'grid_view', web: 'grid_view' },
  schedule: { ios: 'calendar', android: 'calendar_month', web: 'calendar_month' },
  profile: { ios: 'person.crop.circle.fill', android: 'person', web: 'person' },
} as const;

export function BottomNavigation({ activePage, onSelectPage }: BottomNavigationProps) {
  return (
    <View style={styles.bar}>
      {items.map((item) => {
        const active = activePage === item.page;
        const color = active ? '#1B47DB' : '#7C8AA0';

        return (
          <Pressable
            key={item.page}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            onPress={() => onSelectPage(item.page)}
            style={styles.item}
          >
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
    borderTopColor: '#E7ECF3',
    borderTopWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 12,
    paddingTop: 9,
  },
  item: {
    alignItems: 'center',
    flex: 1,
    gap: 4,
    minHeight: 51,
    justifyContent: 'center',
  },
  label: {
    color: '#7C8AA0',
    fontSize: 10,
    fontWeight: '500',
  },
  labelActive: {
    color: '#1B47DB',
    fontWeight: '700',
  },
});
