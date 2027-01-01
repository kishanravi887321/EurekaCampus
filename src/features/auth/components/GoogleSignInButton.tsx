import { Pressable, StyleSheet, Text, View } from 'react-native';

type GoogleSignInButtonProps = {
  label?: string;
  onPress: () => void;
};

export function GoogleSignInButton({
  label = 'Continue with Google',
  onPress,
}: GoogleSignInButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
    >
      <View style={styles.googleMark}>
        <Text style={styles.googleLetter}>G</Text>
      </View>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: '#DCE4EF',
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    minHeight: 52,
    paddingHorizontal: 16,
  },
  buttonPressed: {
    backgroundColor: '#F7F9FC',
  },
  googleMark: {
    alignItems: 'center',
    height: 20,
    justifyContent: 'center',
    marginRight: 10,
    width: 20,
  },
  googleLetter: {
    color: '#4285F4',
    fontSize: 19,
    fontWeight: '700',
  },
  label: {
    color: '#263750',
    fontSize: 13,
    fontWeight: '600',
  },
});
