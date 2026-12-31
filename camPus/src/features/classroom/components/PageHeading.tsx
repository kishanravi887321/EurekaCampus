import { StyleSheet, Text, View } from 'react-native';

type PageHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHeading({ eyebrow, title, description }: PageHeadingProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.eyebrow}>{eyebrow}</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 6,
    marginBottom: 20,
  },
  eyebrow: {
    color: '#1B47DB',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  title: {
    color: '#172B4D',
    fontSize: 27,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  description: {
    color: '#718099',
    fontSize: 13,
    lineHeight: 19,
  },
});
