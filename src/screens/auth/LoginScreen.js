import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {
  TextInput,
  Button,
  Text,
  Card,
  HelperText,
  Snackbar,
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { useAuth } from '../../contexts/AuthContext';
import { theme } from '../../utils/theme';

const LoginScreen = ({ navigation }) => {
  const { login, error, clearError, isLoading } = useAuth();
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  
  // Validation function
  const validateForm = () => {
    const errors = {};
    
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please enter a valid email';
    }
    
    if (!formData.password) {
      errors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleLogin = async () => {
    clearError();
    
    if (!validateForm()) {
      return;
    }

    const result = await login(formData.email.trim().toLowerCase(), formData.password);
    
    if (!result.success) {
      // Error is handled by context
      console.log('Login failed:', result.message);
    }
  };

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    if (formErrors[field]) {
      setFormErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <MaterialCommunityIcons
              name="handshake"
              size={60}
              color={theme.colors.primary}
            />
            <Text style={styles.title}>Welcome Back!</Text>
            <Text style={styles.subtitle}>
              Login to continue connecting with local professionals
            </Text>
          </View>

          <Card style={styles.formCard}>
            <Card.Content style={styles.form}>
              {/* Email Input */}
              <TextInput
                label="Email Address"
                value={formData.email}
                onChangeText={(value) => updateFormData('email', value)}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                left={<TextInput.Icon icon="email" />}
                error={!!formErrors.email}
                style={styles.input}
              />
              <HelperText type="error" visible={!!formErrors.email}>
                {formErrors.email}
              </HelperText>

              {/* Password Input */}
              <TextInput
                label="Password"
                value={formData.password}
                onChangeText={(value) => updateFormData('password', value)}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                left={<TextInput.Icon icon="lock" />}
                right={
                  <TextInput.Icon
                    icon={showPassword ? "eye-off" : "eye"}
                    onPress={() => setShowPassword(!showPassword)}
                  />
                }
                error={!!formErrors.password}
                style={styles.input}
              />
              <HelperText type="error" visible={!!formErrors.password}>
                {formErrors.password}
              </HelperText>

              {/* Login Button */}
              <Button
                mode="contained"
                onPress={handleLogin}
                loading={isLoading}
                disabled={isLoading}
                style={styles.loginButton}
                labelStyle={styles.buttonText}
                icon="login"
              >
                {isLoading ? 'Signing in...' : 'Sign In'}
              </Button>

              {/* Forgot Password */}
              <Button
                mode="text"
                onPress={() => {
                  Alert.alert(
                    'Forgot Password',
                    'Password reset feature will be available in the full version.'
                  );
                }}
                style={styles.forgotButton}
                labelStyle={styles.forgotButtonText}
              >
                Forgot your password?
              </Button>
            </Card.Content>
          </Card>

          {/* Register Link */}
          <View style={styles.registerContainer}>
            <Text style={styles.registerText}>Don't have an account? </Text>
            <Button
              mode="text"
              onPress={() => navigation.navigate('Register')}
              labelStyle={styles.registerButtonText}
              compact
            >
              Sign up here
            </Button>
          </View>

          {/* Demo Credentials */}
          <Card style={styles.demoCard}>
            <Card.Content>
              <Text style={styles.demoTitle}>Demo Credentials</Text>
              <Text style={styles.demoText}>
                Customer: customer@jualocal.com / password123{'\n'}
                Provider: provider@jualocal.com / password123
              </Text>
            </Card.Content>
          </Card>
        </ScrollView>

        {/* Error Snackbar */}
        <Snackbar
          visible={!!error}
          onDismiss={clearError}
          duration={4000}
          style={styles.snackbar}
        >
          {error}
        </Snackbar>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: theme.spacing.md,
  },
  header: {
    alignItems: 'center',
    marginVertical: theme.spacing.xl,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.sm,
  },
  subtitle: {
    fontSize: 14,
    color: theme.customColors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: theme.spacing.lg,
    lineHeight: 20,
  },
  formCard: {
    marginVertical: theme.spacing.lg,
    ...theme.elevation.medium,
  },
  form: {
    padding: theme.spacing.md,
  },
  input: {
    marginBottom: theme.spacing.xs,
    backgroundColor: theme.colors.surface,
  },
  loginButton: {
    marginTop: theme.spacing.lg,
    paddingVertical: theme.spacing.xs,
    backgroundColor: theme.colors.primary,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  forgotButton: {
    marginTop: theme.spacing.md,
  },
  forgotButtonText: {
    fontSize: 14,
    color: theme.colors.primary,
  },
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: theme.spacing.xl,
  },
  registerText: {
    fontSize: 14,
    color: theme.customColors.textSecondary,
  },
  registerButtonText: {
    fontSize: 14,
    color: theme.colors.primary,
    fontWeight: 'bold',
  },
  demoCard: {
    marginTop: theme.spacing.lg,
    backgroundColor: theme.customColors.accent + '20', // 20% opacity
    borderWidth: 1,
    borderColor: theme.customColors.accent,
  },
  demoTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: theme.customColors.accent,
    marginBottom: theme.spacing.xs,
    textAlign: 'center',
  },
  demoText: {
    fontSize: 12,
    color: theme.customColors.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
  },
  snackbar: {
    backgroundColor: theme.customColors.error,
  },
});

export default LoginScreen;
