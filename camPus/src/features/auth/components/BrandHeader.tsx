import { StyleSheet, Text, View } from 'react-native';

export function BrandHeader() {
  return (
    <View style={styles.container}>
      <View style={styles.mark}>
        <Text style={styles.markText}>S</Text>
      </View>
      <Text style={styles.name}>Silver Eureka</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 11,
    marginBottom: 24,
  },
  mark: {
    alignItems: 'center',
    backgroundColor: '#1B47DB',
    borderRadius: 11,
    height: 38,
    justifyContent: 'center',
    width: 38,
  },
  markText: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '700',
  },
  name: {
    color: '#172B4D',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
});
