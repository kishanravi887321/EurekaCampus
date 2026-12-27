import { useState } from 'react';
import { Pressable, StyleSheet, Text, View, type TextInputProps } from 'react-native';

import { AuthTextField } from './AuthTextField';
import { GoogleSignInButton } from './GoogleSignInButton';
import { RoleDropdown } from './RoleDropdown';
import type { CampusRole, LoginFeedback } from '../types';
import { validateLoginCredentials, validateOrganizationId } from '../validation';

type LoginFormProps = {
  wide: boolean;
};

type LoginStep = 'methods' | 'google' | 'email';

export function LoginForm({ wide }: LoginFormProps) {
  const [step, setStep] = useState<LoginStep>('methods');
  const [organizationId, setOrganizationId] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<CampusRole>('student');
  const [feedback, setFeedback] = useState<LoginFeedback | null>(null);

  const changeStep = (nextStep: LoginStep) => {
    setStep(nextStep);
    setFeedback(null);
  };

  const handleEmailSignIn = () => {
    const validationMessage = validateLoginCredentials({
      organizationId,
      email,
      password,
      role,
    });

    if (validationMessage) {
      setFeedback({ tone: 'error', message: validationMessage });
      return;
    }

    setFeedback({
      tone: 'info',
      message:
        'Email sign-in is UI-only for now. Your credentials were not sent or saved.',
    });
  };

  const handleGoogleSignIn = () => {
    const validationMessage = validateOrganizationId(organizationId);
    if (validationMessage) {
      setFeedback({ tone: 'error', message: validationMessage });
      return;
    }

    setFeedback({
      tone: 'info',
      message:
        'Google sign-in is UI-only for now. Configure OAuth and account verification to enable it.',
    });
  };

  const handleFieldChange =
    (setter: (value: string) => void): TextInputProps['onChangeText'] =>
    (value) => {
      setter(value);
      if (feedback) {
        setFeedback(null);
      }
    };

  const isOptionsStep = step === 'methods';

  return (
    <View style={wide ? styles.widePanel : styles.compactPanel}>
      <View style={styles.headingGroup}>
        <Text style={styles.heading}>
          {isOptionsStep ? 'Sign in' : step === 'google' ? 'Google sign-in' : 'Email sign-in'}
        </Text>
      </View>

      {isOptionsStep ? (
        <View style={styles.methodOptions}>
          <GoogleSignInButton onPress={() => changeStep('google')} />
          <Pressable
            accessibilityRole="button"
            onPress={() => changeStep('email')}
            style={styles.methodLink}
          >
            <Text style={styles.methodLinkText}>Use email and password</Text>
          </Pressable>
        </View>
      ) : (
        <View style={styles.fields}>
          <RoleDropdown value={role} onChange={setRole} />

          <AuthTextField
            label="Organization ID"
            value={organizationId}
            onChangeText={handleFieldChange(setOrganizationId)}
            placeholder="Enter your organization ID"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="off"
            returnKeyType={step === 'email' ? 'next' : 'done'}
          />

          {step === 'email' && (
            <>
              <AuthTextField
                label="Email address"
                value={email}
                onChangeText={handleFieldChange(setEmail)}
                placeholder="you@example.com"
                keyboardType="email-address"
                textContentType="emailAddress"
                autoComplete="email"
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="next"
              />

              <AuthTextField
                label="Password"
                value={password}
                onChangeText={handleFieldChange(setPassword)}
                placeholder="Enter your password"
                textContentType="password"
                autoComplete="current-password"
                autoCapitalize="none"
                secureTextEntry
                returnKeyType="go"
                onSubmitEditing={handleEmailSignIn}
              />
            </>
          )}

          {feedback && (
            <View
              accessibilityLiveRegion="polite"
              accessibilityRole={feedback.tone === 'error' ? 'alert' : 'text'}
              style={[
                styles.feedback,
                feedback.tone === 'error' ? styles.feedbackError : styles.feedbackInfo,
              ]}
            >
              <Text
                style={[
                  styles.feedbackText,
                  feedback.tone === 'error' ? styles.feedbackErrorText : styles.feedbackInfoText,
                ]}
              >
                {feedback.message}
              </Text>
            </View>
          )}

          {step === 'google' ? (
            <GoogleSignInButton label="Continue with Google" onPress={handleGoogleSignIn} />
          ) : (
            <Pressable
              accessibilityRole="button"
              onPress={handleEmailSignIn}
              style={({ pressed }) => [styles.primaryButton, pressed && styles.primaryButtonPressed]}
            >
              <Text style={styles.primaryButtonText}>Sign in</Text>
              <Text style={styles.primaryButtonArrow}>→</Text>
            </Pressable>
          )}

          <Pressable
            accessibilityRole="button"
            onPress={() => changeStep(step === 'google' ? 'email' : 'google')}
            style={styles.alternateMethod}
          >
            <Text style={styles.alternateMethodText}>
              {step === 'google' ? 'Use email and password instead' : 'Continue with Google instead'}
            </Text>
          </Pressable>
        </View>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  widePanel: {
    justifyContent: 'center',
    paddingVertical: 16,
  },
  compactPanel: {
    paddingVertical: 8,
  },
  headingGroup: {
    marginBottom: 16,
  },
  heading: {
    color: '#172B4D',
    fontSize: 27,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  methodOptions: {
    gap: 18,
  },
  fields: {
    gap: 10,
  },
  feedback: {
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  feedbackError: {
    backgroundColor: '#FFF4F3',
    borderColor: '#F2C8C3',
  },
  feedbackInfo: {
    backgroundColor: '#F1F5FF',
    borderColor: '#CEDBFF',
  },
  feedbackText: {
    fontSize: 12,
    lineHeight: 18,
  },
  feedbackErrorText: {
    color: '#9F3025',
  },
  feedbackInfoText: {
    color: '#294A9E',
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: '#1B47DB',
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    minHeight: 52,
    paddingHorizontal: 16,
  },
  primaryButtonPressed: {
    backgroundColor: '#1539B5',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  primaryButtonArrow: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '500',
    marginLeft: 9,
    marginTop: -2,
  },
  methodLink: {
    alignSelf: 'center',
    minHeight: 40,
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  methodLinkText: {
    color: '#1B47DB',
    fontSize: 13,
    fontWeight: '600',
  },
  alternateMethod: {
    alignItems: 'center',
    minHeight: 42,
    justifyContent: 'center',
  },
  alternateMethodText: {
    color: '#1B47DB',
    fontSize: 12,
    fontWeight: '600',
  },
});
