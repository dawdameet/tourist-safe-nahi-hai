// Pure Dark Theme UI Components Design System
import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

// Color System
export const Colors = {
  // Primary Backgrounds
  primary: '#000000',           // Pure black
  secondary: '#1A1A1A',         // Dark gray for elevated surfaces
  
  // Text Hierarchy
  text: {
    primary: '#FFFFFF',         // Pure white
    secondary: '#CCCCCC',       // Light gray
    tertiary: '#888888',        // Medium gray
  },
  
  // Status Colors (muted for dark theme)
  status: {
    safe: '#4CAF50',
    warning: '#FF9800',
    danger: '#F44336',
    info: '#2196F3',
  },
  
  // Subtle Accents
  accent: {
    translucent: 'rgba(255, 255, 255, 0.1)',
    blur: 'rgba(26, 26, 26, 0.8)',
    overlay: 'rgba(0, 0, 0, 0.7)',
  },
  
  // Interactive States
  interactive: {
    pressed: 'rgba(255, 255, 255, 0.2)',
    disabled: 'rgba(255, 255, 255, 0.3)',
    focus: 'rgba(255, 255, 255, 0.1)',
  }
};

// Typography Hierarchy
export const Typography = {
  display: {
    fontSize: 32,
    fontWeight: 'bold',
    lineHeight: 40,
    color: Colors.text.primary,
  },
  heading: {
    fontSize: 24,
    fontWeight: '600',
    lineHeight: 30,
    color: Colors.text.primary,
  },
  body: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
    color: Colors.text.primary,
  },
  caption: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
    color: Colors.text.secondary,
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 16,
    color: Colors.text.tertiary,
  },
};

// Spacing System (4px base unit)
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  xxxxl: 40,
};

// Border Radius
export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  round: 999,
};

// Shadows
export const Shadows = {
  sm: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
};

// Component Sizes
export const Sizes = {
  // Touch targets
  touchTarget: 44,
  
  // Icons
  icon: {
    sm: 24,
    md: 48,
    lg: 64,
  },
  
  // Navigation
  navHeight: 60,
  
  // Screen dimensions
  screen: {
    width,
    height,
  },
};

// Layout Constants
export const Layout = {
  screenPadding: Spacing.xl,
  sectionGap: Spacing.xxxl,
  itemSpacing: Spacing.lg,
  cardPadding: Spacing.xl,
};

// Animation Durations
export const Animations = {
  fast: 150,
  normal: 300,
  slow: 500,
};

export default {
  Colors,
  Typography,
  Spacing,
  BorderRadius,
  Shadows,
  Sizes,
  Layout,
  Animations,
};
