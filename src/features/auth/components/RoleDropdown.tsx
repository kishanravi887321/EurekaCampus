import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { CampusRole } from '../types';

type RoleDropdownProps = {
  value: CampusRole;
  onChange: (role: CampusRole) => void;
};

const roles: { value: CampusRole; label: string }[] = [
  { value: 'student', label: 'Student' },
  { value: 'faculty', label: 'Faculty' },
];

export function RoleDropdown({ value, onChange }: RoleDropdownProps) {
  const [open, setOpen] = useState(false);
  const selectedRole = roles.find((role) => role.value === value) ?? roles[0];

  return (
    <View style={styles.field}>
      <Text style={styles.label}>Continue as</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Role: ${selectedRole.label}`}
        accessibilityState={{ expanded: open }}
        onPress={() => setOpen((isOpen) => !isOpen)}
        style={[styles.trigger, open && styles.triggerOpen]}
      >
        <Text style={styles.selectedValue}>{selectedRole.label}</Text>
        <Text style={styles.chevron}>{open ? '⌃' : '⌄'}</Text>
      </Pressable>

      {open && (
        <View style={styles.options}>
          {roles.map((role) => {
            const selected = role.value === value;
            return (
              <Pressable
                key={role.value}
                accessibilityRole="radio"
                accessibilityState={{ checked: selected }}
                onPress={() => {
                  onChange(role.value);
                  setOpen(false);
                }}
                style={[styles.option, selected && styles.optionSelected]}
              >
                <Text style={[styles.optionLabel, selected && styles.optionLabelSelected]}>
                  {role.label}
                </Text>
                {selected && <Text style={styles.checkmark}>✓</Text>}
              </Pressable>
            );
          })}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: 8,
    position: 'relative',
    zIndex: 2,
  },
  label: {
    color: '#34445E',
    fontSize: 13,
    fontWeight: '600',
  },
  trigger: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: '#DFE6F0',
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 46,
    paddingHorizontal: 14,
  },
  triggerOpen: {
    borderColor: '#1D4ED8',
  },
  selectedValue: {
    color: '#0F172A',
    fontSize: 14,
  },
  chevron: {
    color: '#1D4ED8',
    fontSize: 20,
    lineHeight: 22,
  },
  options: {
    backgroundColor: '#FFFFFF',
    borderColor: '#DFE6F0',
    borderRadius: 12,
    borderWidth: 1,
    elevation: 8,
    left: 0,
    overflow: 'hidden',
    position: 'absolute',
    right: 0,
    top: 72,
    zIndex: 3,
  },
  option: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 42,
    paddingHorizontal: 14,
  },
  optionSelected: {
    backgroundColor: '#EEF4FF',
  },
  optionLabel: {
    color: '#334155',
    fontSize: 13,
  },
  optionLabelSelected: {
    color: '#1D4ED8',
    fontWeight: '600',
  },
  checkmark: {
    color: '#1D4ED8',
    fontSize: 15,
    fontWeight: '700',
  },
});
