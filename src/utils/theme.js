import { DefaultTheme } from 'react-native-paper';

// Kenyan-inspired color palette
const colors = {
  // Primary colors inspired by Kenyan flag and culture
  primary: '#B22222',      // Deep red from Kenyan flag
  primaryLight: '#D2691E',  // Warm orange/red
  primaryDark: '#8B0000',   // Dark red
  
  // Secondary colors inspired by African earth tones
  secondary: '#228B22',     // Forest green from flag
  secondaryLight: '#32CD32', // Lime green
  secondaryDark: '#006400',  // Dark green
  
  // Accent colors
  accent: '#DAA520',        // Golden rod (representing Kenyan sunshine)
  accentLight: '#FFD700',   // Gold
  accentDark: '#B8860B',    // Dark golden rod
  
  // Neutral colors with warm undertones
  background: '#FFF8F0',    // Warm white (like African ivory)
  surface: '#FFFFFF',
  card: '#FFFFFF',
  
  // Text colors
  text: '#2F2F2F',          // Warm dark gray
  textSecondary: '#666666',
  textLight: '#999999',
  placeholder: '#CCCCCC',
  
  // Status colors
  success: '#228B22',
  warning: '#DAA520',
  error: '#B22222',
  info: '#4682B4',
  
  // Border and divider colors
  border: '#E0E0E0',
  divider: '#F0F0F0',
  
  // Category-specific colors
  categories: {
    services: '#4682B4',      // Steel blue
    products: '#CD853F',      // Peru/craft color
    emergency: '#FF4500',     // Orange red
    featured: '#DAA520',      // Golden rod
  },
  
  // Rating stars
  rating: '#FFD700',
  
  // Map colors
  map: {
    primary: '#B22222',
    secondary: '#228B22',
    cluster: '#DAA520',
  }
};

// Paper theme configuration
export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.primary,
    accent: colors.accent,
    background: colors.background,
    surface: colors.surface,
    text: colors.text,
    placeholder: colors.placeholder,
    backdrop: 'rgba(0, 0, 0, 0.5)',
    onSurface: colors.text,
    notification: colors.primary,
  },
  // Custom colors not part of Paper theme
  customColors: colors,
  
  // Typography
  fonts: {
    ...DefaultTheme.fonts,
    regular: {
      fontFamily: 'System',
      fontWeight: '400',
    },
    medium: {
      fontFamily: 'System',
      fontWeight: '500',
    },
    light: {
      fontFamily: 'System',
      fontWeight: '300',
    },
    thin: {
      fontFamily: 'System',
      fontWeight: '100',
    },
  },
  
  // Spacing system
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 40,
  },
  
  // Border radius
  roundness: 8,
  
  // Elevation/shadows
  elevation: {
    small: {
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 1,
      },
      shadowOpacity: 0.18,
      shadowRadius: 1.0,
      elevation: 1,
    },
    medium: {
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
    },
    large: {
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.30,
      shadowRadius: 4.65,
      elevation: 8,
    },
  },
};

// Helper functions for theme usage
export const getServiceCategoryColor = (category) => {
  const categoryColors = {
    plumbing: '#4682B4',
    electrical: '#DAA520', 
    carpentry: '#CD853F',
    masonry: '#708090',
    painting: '#FF69B4',
    cleaning: '#20B2AA',
    gardening: '#228B22',
    security: '#2F4F4F',
    automotive: '#FF4500',
    tech_repair: '#4169E1',
  };
  
  return categoryColors[category] || colors.primary;
};

export const getProductCategoryColor = (category) => {
  const categoryColors = {
    art_decor: '#9370DB',
    fashion_textiles: '#DC143C',
    pottery_ceramics: '#CD853F',
    woodwork: '#A0522D',
    jewelry: '#FFD700',
    food_products: '#32CD32',
    crafts: '#FF69B4',
    furniture: '#8B4513',
  };
  
  return categoryColors[category] || colors.secondary;
};

export const getCategoryIcon = (category) => {
  const categoryIcons = {
    // Services
    plumbing: 'water-pump',
    electrical: 'lightning-bolt',
    carpentry: 'hammer',
    masonry: 'home-variant',
    painting: 'format-paint',
    cleaning: 'broom',
    gardening: 'flower',
    security: 'shield-check',
    automotive: 'car-wrench',
    tech_repair: 'phone-check',
    
    // Products
    art_decor: 'palette',
    fashion_textiles: 'tshirt-crew',
    pottery_ceramics: 'pot',
    woodwork: 'tree',
    jewelry: 'diamond-stone',
    food_products: 'food-apple',
    crafts: 'hand-heart',
    furniture: 'sofa',
  };
  
  return categoryIcons[category] || 'help-circle';
};

export default theme;
