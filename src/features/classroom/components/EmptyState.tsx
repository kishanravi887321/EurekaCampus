import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SymbolView, type SymbolViewProps } from 'expo-symbols';

type EmptyStateProps = {
  title: string;
  description: string;
  iconName?: SymbolViewProps['name'];
  actionLabel?: string;
  onActionPress?: () => void;
};

export function EmptyState({
  title,
  description,
  iconName = { ios: 'plus', android: 'add', web: 'add' },
  actionLabel,
  onActionPress,
}: EmptyStateProps) {
  return (
    <View style={styles.card}>
      <View style={styles.icon}>
        <SymbolView name={iconName} size={24} tintColor="#1D4ED8" />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
      {actionLabel && onActionPress && (
        <Pressable
          accessibilityRole="button"
          onPress={onActionPress}
          style={({ pressed }) => [styles.actionButton, pressed && styles.actionButtonPressed]}
        >
          <Text style={styles.actionButtonText}>{actionLabel}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: '#E5ECF6',
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 24,
    paddingVertical: 36,
  },
  icon: {
    alignItems: 'center',
    backgroundColor: '#EEF4FF',
    borderRadius: 16,
    height: 52,
    justifyContent: 'center',
    marginBottom: 16,
    width: 52,
  },
  title: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: -0.2,
    textAlign: 'center',
  },
  description: {
    color: '#64748B',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 6,
    maxWidth: 260,
    textAlign: 'center',
  },
  actionButton: {
    alignItems: 'center',
    backgroundColor: '#EEF4FF',
    borderRadius: 10,
    justifyContent: 'center',
    marginTop: 18,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  actionButtonPressed: {
    backgroundColor: '#DBEAFE',
  },
  actionButtonText: {
    color: '#1D4ED8',
    fontSize: 13,
    fontWeight: '600',
  },
});
