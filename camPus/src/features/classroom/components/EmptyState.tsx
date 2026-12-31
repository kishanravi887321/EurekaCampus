import { StyleSheet, Text, View } from 'react-native';

type EmptyStateProps = {
  title: string;
  description: string;
};

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <View style={styles.card}>
      <View style={styles.icon}>
        <Text style={styles.iconText}>+</Text>
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: '#E5EAF2',
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 22,
    paddingVertical: 30,
  },
  icon: {
    alignItems: 'center',
    backgroundColor: '#EDF2FF',
    borderRadius: 18,
    height: 52,
    justifyContent: 'center',
    marginBottom: 15,
    width: 52,
  },
  iconText: {
    color: '#1B47DB',
    fontSize: 24,
    fontWeight: '500',
  },
  title: {
    color: '#172B4D',
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  description: {
    color: '#718099',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 6,
    maxWidth: 260,
    textAlign: 'center',
  },
});
