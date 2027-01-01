import {
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandHeader } from '../components/BrandHeader';
import { LoginForm } from '../components/LoginForm';
import type { LocalTestSession } from '../types';

type LoginScreenProps = {
  onLocalSignIn: (session: LocalTestSession) => void;
};

export default function LoginScreen({ onLocalSignIn }: LoginScreenProps) {
  const { width } = useWindowDimensions();
  const wide = width >= 700;

  return (
    <ImageBackground
      accessible={false}
      source={require('@/assets/images/loginbackground.png')}
      resizeMode="cover"
      style={styles.background}
    >
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.keyboardView}
        >
          <View style={[styles.screen, !wide && styles.mobileScreen]}>
            <View
              style={[
                styles.content,
                wide ? styles.wideContent : styles.mobileContent,
              ]}
            >
              <BrandHeader />
              <LoginForm wide={wide} onLocalSignIn={onLocalSignIn} />
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  safeArea: {
    backgroundColor: 'transparent',
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  screen: {
    flex: 1,
    justifyContent: 'center',
  },
  mobileScreen: {
    justifyContent: 'flex-start',
  },
  content: {
    alignSelf: 'center',
    maxWidth: 480,
    paddingHorizontal: 24,
    width: '100%',
  },
  wideContent: {
    paddingHorizontal: 40,
  },
  mobileContent: {
    paddingTop: 16,
  },
});
