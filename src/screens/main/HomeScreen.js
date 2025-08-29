import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { 
  Card, 
  Button,
  Chip,
  Avatar,
} from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth } from '../../contexts/AuthContext';
import { theme } from '../../utils/theme';

const { width } = Dimensions.get('window');

const HomeScreen = () => {
  const { user, logout } = useAuth();

  const categories = [
    { name: 'Plumbing', icon: 'water-pump', color: theme.customColors.categories.services },
    { name: 'Crafts', icon: 'palette', color: theme.customColors.categories.products },
    { name: 'Electrical', icon: 'lightning-bolt', color: theme.customColors.categories.services },
    { name: 'Pottery', icon: 'pot', color: theme.customColors.categories.products },
  ];

  const featuredServices = [
    { name: 'John the Carpenter', category: 'Carpentry', rating: 4.8, price: 'KES 1,500/hr' },
    { name: 'Mary the Potter', category: 'Pottery', rating: 4.9, price: 'KES 2,000' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Welcome Section */}
        <Card style={styles.welcomeCard}>
          <Card.Content>
            <View style={styles.welcomeHeader}>
              <View>
                <Text style={styles.welcomeText}>
                  Jambo, {user?.firstName || 'User'}! 👋
                </Text>
                <Text style={styles.welcomeSubtext}>
                  {user?.userType === 'provider' ? 
                    'Ready to serve your community?' : 
                    'What can we help you find today?'}
                </Text>
              </View>
              <TouchableOpacity onPress={logout}>
                <MaterialCommunityIcons
                  name="logout"
                  size={24}
                  color={theme.colors.primary}
                />
              </TouchableOpacity>
            </View>
          </Card.Content>
        </Card>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity style={[styles.actionButton, { backgroundColor: theme.customColors.categories.services }]}>
            <MaterialCommunityIcons name="tools" size={30} color="white" />
            <Text style={styles.actionText}>Find Services</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.actionButton, { backgroundColor: theme.customColors.categories.products }]}>
            <MaterialCommunityIcons name="shopping" size={30} color="white" />
            <Text style={styles.actionText}>Browse Products</Text>
          </TouchableOpacity>
        </View>

        {/* Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Popular Categories</Text>
          <View style={styles.categoriesContainer}>
            {categories.map((category, index) => (
              <TouchableOpacity key={index} style={styles.categoryItem}>
                <View style={[styles.categoryIcon, { backgroundColor: category.color }]}>
                  <MaterialCommunityIcons
                    name={category.icon}
                    size={24}
                    color="white"
                  />
                </View>
                <Text style={styles.categoryName}>{category.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Featured Providers */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Featured This Week</Text>
          {featuredServices.map((service, index) => (
            <Card key={index} style={styles.serviceCard}>
              <Card.Content style={styles.serviceContent}>
                <Avatar.Icon
                  size={50}
                  icon="account"
                  style={{ backgroundColor: theme.colors.primary }}
                />
                <View style={styles.serviceInfo}>
                  <Text style={styles.serviceName}>{service.name}</Text>
                  <Text style={styles.serviceCategory}>{service.category}</Text>
                  <View style={styles.serviceDetails}>
                    <Chip
                      icon="star"
                      textStyle={styles.chipText}
                      style={styles.ratingChip}
                    >
                      {service.rating}
                    </Chip>
                    <Text style={styles.servicePrice}>{service.price}</Text>
                  </View>
                </View>
              </Card.Content>
            </Card>
          ))}
        </View>

        {/* Domain Integration Teaser */}
        <Card style={styles.domainCard}>
          <Card.Content>
            <View style={styles.domainHeader}>
              <MaterialCommunityIcons
                name="web"
                size={40}
                color={theme.customColors.accent}
              />
              <View style={styles.domainText}>
                <Text style={styles.domainTitle}>Get Your .ke Domain</Text>
                <Text style={styles.domainSubtitle}>
                  Establish your digital presence with a Kenyan domain
                </Text>
              </View>
            </View>
            <Button
              mode="contained"
              style={[styles.domainButton, { backgroundColor: theme.customColors.accent }]}
              labelStyle={{ color: 'white' }}
            >
              Check Availability
            </Button>
          </Card.Content>
        </Card>

        {/* Statistics for Demo */}
        <Card style={styles.statsCard}>
          <Card.Content>
            <Text style={styles.statsTitle}>Platform Impact</Text>
            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>2,500+</Text>
                <Text style={styles.statLabel}>Active Providers</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>15,000+</Text>
                <Text style={styles.statLabel}>Happy Customers</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>47</Text>
                <Text style={styles.statLabel}>Counties Served</Text>
              </View>
            </View>
          </Card.Content>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollView: {
    flex: 1,
    padding: theme.spacing.md,
  },
  welcomeCard: {
    marginBottom: theme.spacing.lg,
    backgroundColor: theme.colors.primary + '10',
    borderWidth: 1,
    borderColor: theme.colors.primary + '30',
  },
  welcomeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: theme.spacing.xs,
  },
  welcomeSubtext: {
    fontSize: 14,
    color: theme.customColors.textSecondary,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.xl,
  },
  actionButton: {
    flex: 0.48,
    aspectRatio: 1.5,
    borderRadius: theme.roundness,
    justifyContent: 'center',
    alignItems: 'center',
    ...theme.elevation.medium,
  },
  actionText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
    marginTop: theme.spacing.sm,
  },
  section: {
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.customColors.text,
    marginBottom: theme.spacing.md,
  },
  categoriesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryItem: {
    width: (width - theme.spacing.md * 2 - theme.spacing.md) / 2,
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  categoryIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  categoryName: {
    fontSize: 14,
    color: theme.customColors.text,
    textAlign: 'center',
  },
  serviceCard: {
    marginBottom: theme.spacing.md,
  },
  serviceContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  serviceInfo: {
    flex: 1,
    marginLeft: theme.spacing.md,
  },
  serviceName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.customColors.text,
    marginBottom: theme.spacing.xs,
  },
  serviceCategory: {
    fontSize: 14,
    color: theme.customColors.textSecondary,
    marginBottom: theme.spacing.sm,
  },
  serviceDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ratingChip: {
    backgroundColor: theme.customColors.accent,
  },
  chipText: {
    color: 'white',
    fontSize: 12,
  },
  servicePrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  domainCard: {
    marginBottom: theme.spacing.lg,
    backgroundColor: theme.customColors.accent + '10',
    borderWidth: 1,
    borderColor: theme.customColors.accent + '30',
  },
  domainHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  domainText: {
    flex: 1,
    marginLeft: theme.spacing.md,
  },
  domainTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.customColors.accent,
    marginBottom: theme.spacing.xs,
  },
  domainSubtitle: {
    fontSize: 12,
    color: theme.customColors.textSecondary,
  },
  domainButton: {
    marginTop: theme.spacing.sm,
  },
  statsCard: {
    marginBottom: theme.spacing.lg,
  },
  statsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.customColors.text,
    textAlign: 'center',
    marginBottom: theme.spacing.md,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: theme.spacing.xs,
  },
  statLabel: {
    fontSize: 12,
    color: theme.customColors.textSecondary,
    textAlign: 'center',
  },
});

export default HomeScreen;
