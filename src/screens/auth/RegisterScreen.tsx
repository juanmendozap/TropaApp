import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
} from 'react-native';
import {
  Text,
  TextInput,
  Button,
  Surface,
  HelperText,
} from 'react-native-paper';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useI18n } from '../../i18n';
import { isValidEmail, isValidPassword } from '../../utils/helpers';

type RegisterScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Register'
>;

interface Props {
  navigation: RegisterScreenNavigationProp;
}

const RegisterScreen: React.FC<Props> = ({ navigation }) => {
  const { register, isLoading } = useAuth();
  const { t } = useI18n();

  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const validateEmail = (text: string) => {
    setEmail(text);
    if (text && !isValidEmail(text)) {
      setEmailError(t.auth.invalidEmail);
    } else {
      setEmailError('');
    }
  };

  const validatePassword = (text: string) => {
    setPassword(text);
    const validation = isValidPassword(text);
    if (text && !validation.valid) {
      setPasswordError(t.auth.passwordMinLength);
    } else {
      setPasswordError('');
    }
  };

  const handleRegister = async () => {
    setError('');

    if (!displayName || !email || !password || !confirmPassword) {
      setError(t.auth.fillAllFields);
      return;
    }

    if (!isValidEmail(email)) {
      setError(t.auth.invalidEmail);
      return;
    }

    const passwordValidation = isValidPassword(password);
    if (!passwordValidation.valid) {
      setError(t.auth.passwordMinLength);
      return;
    }

    if (password !== confirmPassword) {
      setError(t.auth.passwordsNoMatch);
      return;
    }

    try {
      await register(email, password, displayName);
    } catch (err: any) {
      setError(err.message || t.auth.registerFailed);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Surface style={styles.surface} elevation={2}>
          {/* Logo */}
          <View style={styles.logoContainer}>
            <Image
              source={require('../../../assets/logo.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>

          <Text variant="headlineLarge" style={styles.title}>
            {t.auth.joinTropa}
          </Text>
          <Text variant="titleMedium" style={styles.subtitle}>
            {t.auth.createAccount}
          </Text>

          <View style={styles.form}>
            <TextInput
              label={t.auth.fullName}
              value={displayName}
              onChangeText={setDisplayName}
              mode="outlined"
              autoCapitalize="words"
              autoComplete="name"
              style={styles.input}
              left={<TextInput.Icon icon="account" />}
            />

            <TextInput
              label={t.auth.email}
              value={email}
              onChangeText={validateEmail}
              mode="outlined"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              error={!!emailError}
              style={styles.input}
              left={<TextInput.Icon icon="email" />}
            />
            <HelperText type="error" visible={!!emailError}>
              {emailError}
            </HelperText>

            <TextInput
              label={t.auth.password}
              value={password}
              onChangeText={validatePassword}
              mode="outlined"
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              error={!!passwordError}
              style={styles.input}
              left={<TextInput.Icon icon="lock" />}
              right={
                <TextInput.Icon
                  icon={showPassword ? 'eye-off' : 'eye'}
                  onPress={() => setShowPassword(!showPassword)}
                />
              }
            />
            <HelperText type="error" visible={!!passwordError}>
              {passwordError}
            </HelperText>

            <TextInput
              label={t.auth.confirmPassword}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              mode="outlined"
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              style={styles.input}
              left={<TextInput.Icon icon="lock-check" />}
            />

            {error ? (
              <HelperText type="error" visible={true} style={styles.errorText}>
                {error}
              </HelperText>
            ) : null}

            <Button
              mode="contained"
              onPress={handleRegister}
              loading={isLoading}
              disabled={isLoading}
              style={styles.button}
              contentStyle={styles.buttonContent}
            >
              {t.auth.createAccountBtn}
            </Button>

            <View style={styles.footer}>
              <Text variant="bodyMedium">{t.auth.hasAccount} </Text>
              <Button
                mode="text"
                compact
                onPress={() => navigation.navigate('Login')}
              >
                {t.auth.signIn}
              </Button>
            </View>
          </View>
        </Surface>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0f',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  surface: {
    padding: 32,
    borderRadius: 20,
    backgroundColor: '#12121a',
    borderWidth: 1,
    borderColor: '#1f1f2e',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 16,
  },
  title: {
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
    letterSpacing: 2,
  },
  subtitle: {
    textAlign: 'center',
    color: '#8a8a8a',
    marginBottom: 32,
  },
  form: {
    gap: 4,
  },
  input: {
    backgroundColor: '#1a1a24',
  },
  button: {
    marginTop: 20,
    borderRadius: 12,
    backgroundColor: '#1b5299',
  },
  buttonContent: {
    paddingVertical: 10,
  },
  errorText: {
    textAlign: 'center',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
});

export default RegisterScreen;
