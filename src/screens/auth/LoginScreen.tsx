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
import { isValidEmail } from '../../utils/helpers';

type LoginScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Login'
>;

interface Props {
  navigation: LoginScreenNavigationProp;
}

const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const { login, isLoading } = useAuth();
  const { t } = useI18n();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [emailError, setEmailError] = useState('');

  const validateEmail = (text: string) => {
    setEmail(text);
    if (text && !isValidEmail(text)) {
      setEmailError(t.auth.invalidEmail);
    } else {
      setEmailError('');
    }
  };

  const handleLogin = async () => {
    setError('');

    if (!email || !password) {
      setError(t.auth.fillAllFields);
      return;
    }

    if (!isValidEmail(email)) {
      setError(t.auth.invalidEmail);
      return;
    }

    try {
      await login(email, password);
    } catch (err: any) {
      setError(err.message || t.auth.loginFailed);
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
            TROPA
          </Text>
          <Text variant="titleMedium" style={styles.subtitle}>
            {t.auth.welcomeBack} {t.auth.signInToContinue}
          </Text>

          <View style={styles.form}>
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
              onChangeText={setPassword}
              mode="outlined"
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              style={styles.input}
              left={<TextInput.Icon icon="lock" />}
              right={
                <TextInput.Icon
                  icon={showPassword ? 'eye-off' : 'eye'}
                  onPress={() => setShowPassword(!showPassword)}
                />
              }
            />

            {error ? (
              <HelperText type="error" visible={true} style={styles.errorText}>
                {error}
              </HelperText>
            ) : null}

            <Button
              mode="contained"
              onPress={handleLogin}
              loading={isLoading}
              disabled={isLoading}
              style={styles.button}
              contentStyle={styles.buttonContent}
            >
              {t.auth.signIn}
            </Button>

            <View style={styles.footer}>
              <Text variant="bodyMedium">{t.auth.noAccount} </Text>
              <Button
                mode="text"
                compact
                onPress={() => navigation.navigate('Register')}
              >
                {t.auth.register}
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
    gap: 8,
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

export default LoginScreen;
