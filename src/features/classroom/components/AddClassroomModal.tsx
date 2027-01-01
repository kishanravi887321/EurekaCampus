import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SymbolView } from 'expo-symbols';

import type { ClassroomItem } from '../types';

type AddClassroomModalProps = {
  visible: boolean;
  defaultMode?: 'join' | 'create';
  onClose: () => void;
  onAddClassroom: (classroom: ClassroomItem) => void;
};

const accentPalette = ['#1D4ED8', '#2563EB', '#0284C7', '#1E40AF'];

export function AddClassroomModal({
  visible,
  defaultMode = 'join',
  onClose,
  onAddClassroom,
}: AddClassroomModalProps) {
  const [mode, setMode] = useState<'join' | 'create'>(defaultMode);
  const [className, setClassName] = useState('');
  const [subject, setSubject] = useState('');
  const [classCode, setClassCode] = useState('');
  const [error, setError] = useState<string | null>(null);

  const resetAndClose = () => {
    setClassName('');
    setSubject('');
    setClassCode('');
    setError(null);
    onClose();
  };

  const handleSubmit = () => {
    if (mode === 'join') {
      const trimmedCode = classCode.trim().toUpperCase();
      if (!trimmedCode) {
        setError('Enter a class code to join.');
        return;
      }

      onAddClassroom({
        id: `${Date.now()}`,
        name: `Classroom ${trimmedCode}`,
        subject: 'Joined via class code',
        code: trimmedCode,
        accentColor: accentPalette[trimmedCode.length % accentPalette.length],
      });
      resetAndClose();
      return;
    }

    const trimmedName = className.trim();
    if (!trimmedName) {
      setError('Enter a name for your classroom.');
      return;
    }

    const generatedCode = trimmedName
      .replace(/[^A-Za-z0-9]/g, '')
      .slice(0, 4)
      .toUpperCase()
      .padEnd(4, 'X')
      .concat(`-${Math.floor(100 + Math.random() * 900)}`);

    onAddClassroom({
      id: `${Date.now()}`,
      name: trimmedName,
      subject: subject.trim() || 'General Studies',
      code: generatedCode,
      accentColor: accentPalette[trimmedName.length % accentPalette.length],
    });
    resetAndClose();
  };

  return (
    <Modal
      animationType="fade"
      transparent
      visible={visible}
      onRequestClose={resetAndClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.overlay}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close add classroom dialog"
          onPress={resetAndClose}
          style={styles.backdrop}
        />

        <View style={styles.sheet}>
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <View style={styles.headerIcon}>
                <SymbolView
                  name={{ ios: 'plus.circle.fill', android: 'add_circle', web: 'add_circle' }}
                  size={20}
                  tintColor="#1D4ED8"
                />
              </View>
              <View>
                <Text style={styles.title}>Add Classroom</Text>
                <Text style={styles.subtitle}>Join with a code or create a new space</Text>
              </View>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Close"
              onPress={resetAndClose}
              style={({ pressed }) => [styles.closeButton, pressed && styles.closeButtonPressed]}
            >
              <SymbolView
                name={{ ios: 'xmark', android: 'close', web: 'close' }}
                size={16}
                tintColor="#64748B"
              />
            </Pressable>
          </View>

          <View style={styles.segment}>
            <Pressable
              accessibilityRole="tab"
              accessibilityState={{ selected: mode === 'join' }}
              onPress={() => {
                setMode('join');
                setError(null);
              }}
              style={[styles.segmentItem, mode === 'join' && styles.segmentItemActive]}
            >
              <Text style={[styles.segmentText, mode === 'join' && styles.segmentTextActive]}>
                Join Class
              </Text>
            </Pressable>
            <Pressable
              accessibilityRole="tab"
              accessibilityState={{ selected: mode === 'create' }}
              onPress={() => {
                setMode('create');
                setError(null);
              }}
              style={[styles.segmentItem, mode === 'create' && styles.segmentItemActive]}
            >
              <Text style={[styles.segmentText, mode === 'create' && styles.segmentTextActive]}>
                Create Class
              </Text>
            </Pressable>
          </View>

          {mode === 'join' ? (
            <View style={styles.form}>
              <Text style={styles.label}>Class code</Text>
              <TextInput
                value={classCode}
                onChangeText={(value) => {
                  setClassCode(value);
                  if (error) setError(null);
                }}
                placeholder="e.g. CS-204"
                placeholderTextColor="#94A3B8"
                autoCapitalize="characters"
                autoCorrect={false}
                selectionColor="#1D4ED8"
                style={styles.input}
                onSubmitEditing={handleSubmit}
              />
              <Text style={styles.helperText}>
                Ask your instructor for the classroom code and enter it above.
              </Text>
            </View>
          ) : (
            <View style={styles.form}>
              <View style={styles.fieldGroup}>
                <Text style={styles.label}>Classroom name</Text>
                <TextInput
                  value={className}
                  onChangeText={(value) => {
                    setClassName(value);
                    if (error) setError(null);
                  }}
                  placeholder="e.g. Modern Physics"
                  placeholderTextColor="#94A3B8"
                  selectionColor="#1D4ED8"
                  style={styles.input}
                />
              </View>
              <View style={styles.fieldGroup}>
                <Text style={styles.label}>Subject or section</Text>
                <TextInput
                  value={subject}
                  onChangeText={setSubject}
                  placeholder="e.g. Science • Room 302"
                  placeholderTextColor="#94A3B8"
                  selectionColor="#1D4ED8"
                  style={styles.input}
                  onSubmitEditing={handleSubmit}
                />
              </View>
            </View>
          )}

          {error && (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}

          <View style={styles.actions}>
            <Pressable
              accessibilityRole="button"
              onPress={resetAndClose}
              style={({ pressed }) => [styles.cancelButton, pressed && styles.cancelButtonPressed]}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={handleSubmit}
              style={({ pressed }) => [styles.submitButton, pressed && styles.submitButtonPressed]}
            >
              <Text style={styles.submitButtonText}>
                {mode === 'join' ? 'Join Class' : 'Create Class'}
              </Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(15, 23, 42, 0.42)',
  },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderColor: '#DBEAFE',
    borderRadius: 24,
    borderWidth: 1,
    elevation: 16,
    maxWidth: 440,
    padding: 22,
    shadowColor: '#1E3A8A',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.16,
    shadowRadius: 24,
    width: '100%',
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  headerLeft: {
    alignItems: 'center',
    flexDirection: 'row',
    flex: 1,
    gap: 12,
  },
  headerIcon: {
    alignItems: 'center',
    backgroundColor: '#EEF4FF',
    borderColor: '#DBEAFE',
    borderRadius: 12,
    borderWidth: 1,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  title: {
    color: '#0F172A',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  subtitle: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 2,
  },
  closeButton: {
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderColor: '#E2E8F0',
    borderRadius: 18,
    borderWidth: 1,
    height: 34,
    justifyContent: 'center',
    width: 34,
  },
  closeButtonPressed: {
    backgroundColor: '#EEF4FF',
  },
  segment: {
    backgroundColor: '#EEF4FF',
    borderRadius: 14,
    flexDirection: 'row',
    marginBottom: 18,
    padding: 4,
  },
  segmentItem: {
    alignItems: 'center',
    borderRadius: 11,
    flex: 1,
    justifyContent: 'center',
    paddingVertical: 10,
  },
  segmentItemActive: {
    backgroundColor: '#FFFFFF',
    elevation: 2,
    shadowColor: '#1E3A8A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  segmentText: {
    color: '#64748B',
    fontSize: 13,
    fontWeight: '600',
  },
  segmentTextActive: {
    color: '#1D4ED8',
    fontWeight: '700',
  },
  form: {
    gap: 12,
  },
  fieldGroup: {
    gap: 6,
  },
  label: {
    color: '#334155',
    fontSize: 13,
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#F8FAFF',
    borderColor: '#CBD5E1',
    borderRadius: 12,
    borderWidth: 1,
    color: '#0F172A',
    fontSize: 14,
    minHeight: 46,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  helperText: {
    color: '#64748B',
    fontSize: 12,
    lineHeight: 17,
  },
  errorBox: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FECACA',
    borderRadius: 10,
    borderWidth: 1,
    marginTop: 12,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  errorText: {
    color: '#B91C1C',
    fontSize: 12,
    fontWeight: '500',
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
  },
  cancelButton: {
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderColor: '#E2E8F0',
    borderRadius: 13,
    borderWidth: 1,
    flex: 1,
    justifyContent: 'center',
    minHeight: 46,
  },
  cancelButtonPressed: {
    backgroundColor: '#F1F5F9',
  },
  cancelButtonText: {
    color: '#475569',
    fontSize: 14,
    fontWeight: '600',
  },
  submitButton: {
    alignItems: 'center',
    backgroundColor: '#1D4ED8',
    borderRadius: 13,
    flex: 1.3,
    justifyContent: 'center',
    minHeight: 46,
  },
  submitButtonPressed: {
    backgroundColor: '#1E40AF',
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});
