import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Dimensions,
  ScrollView,
} from 'react-native';
import { Button, Card } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { theme } from '../../utils/theme';

const { width, height } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {
  return (
    <ImageBackground
      source={{
        uri: 'https://images.unsplash.com/photo-1520637836862-4d197d17c43a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
      }}
      style={styles.background}
      blurRadius={2}
    >
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* Logo and Title Section */}
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <MaterialCommunityIcons
                name="handshake"
                size={80}
                color={theme.colors.primary}
              />
            </View>
            <Text style={styles.title}>Jua Local</Text>
            <Text style={styles.subtitle}>
              Your one-stop platform for local skills and crafts in Kenya
            </Text>
          </View>

          {/* Features Section */}
          <Card style={styles.featuresCard}>
            <Card.Content>
              <Text style={styles.featuresTitle}>What you can do:</Text>
              
              <View style={styles.featureItem}>
                <MaterialCommunityIcons
                  name="account-group"
                  size={24}
                  color={theme.colors.primary}
                />
                <Text style={styles.featureText}>
                  Connect with skilled service providers
                </Text>
              </View>

              <View style={styles.featureItem}>
                <MaterialCommunityIcons
                  name="shopping"
                  size={24}
                  color={theme.customColors.secondary}
                />
                <Text style={styles.featureText}>
                  Discover authentic Kenyan crafts and products
                </Text>
              </View>

              <View style={styles.featureItem}>
                <MaterialCommunityIcons
                  name="web"
                  size={24}
                  color={theme.customColors.accent}
                />
                <Text style={styles.featureText}>
                  Get your .ke domain for your business
                </Text>
              </View>

              <View style={styles.featureItem}>
                <MaterialCommunityIcons
                  name="map-marker-radius"
                  size={24}
                  color={theme.customColors.info}
                />
                <Text style={styles.featureText}>
                  Find services and products near you
                </Text>
              </View>
            </Card.Content>
          </Card>

          {/* Action Buttons */}
          <View style={styles.buttonsContainer}>
            <Button
              mode="contained"
              onPress={() => navigation.navigate('Register')}
              style={styles.primaryButton}
              labelStyle={styles.buttonText}
              icon="account-plus"
            >
              Get Started
            </Button>
            
            <Button
              mode="outlined"
              onPress={() => navigation.navigate('Login')}
              style={styles.secondaryButton}
              labelStyle={styles.secondaryButtonText}
              icon="login"
            >
              I already have an account
            </Button>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Empowering Kenyan communities through digital connections
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: width,
    height: height,
  },
  container: {
    flex: 1,
    backgroundColor: 'rgba(255, 248, 240, 0.95)', // Semi-transparent overlay
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    padding: theme.spacing.md,
  },
  header: {
    alignItems: 'center',
    marginTop: theme.spacing.xxl,
    marginBottom: theme.spacing.xl,
  },
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
    ...theme.elevation.medium,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: theme.spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: theme.customColors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: theme.spacing.lg,
  },
  featuresCard: {
    marginVertical: theme.spacing.lg,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    ...theme.elevation.medium,
  },
  featuresTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.customColors.text,
    marginBottom: theme.spacing.md,
    textAlign: 'center',
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
    paddingHorizontal: theme.spacing.sm,
  },
  featureText: {
    fontSize: 14,
    color: theme.customColors.textSecondary,
    marginLeft: theme.spacing.md,
    flex: 1,
    lineHeight: 20,
  },
  buttonsContainer: {
    marginVertical: theme.spacing.xl,
  },
  primaryButton: {
    marginBottom: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    backgroundColor: theme.colors.primary,
  },
  secondaryButton: {
    borderColor: theme.colors.primary,
    paddingVertical: theme.spacing.xs,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.primary,
  },
  footer: {
    alignItems: 'center',
    marginTop: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
  },
  footerText: {
    fontSize: 12,
    color: theme.customColors.textLight,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default WelcomeScreen;
