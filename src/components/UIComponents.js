import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows, Sizes, Layout } from '../constants/theme';
import GridBackground from './GridBackground';

// Navigation Bar Component
export const NavigationBar = ({ 
  leftIcon, 
  onLeftPress, 
  title, 
  rightIcon, 
  onRightPress,
  style 
}) => (
  <BlurView intensity={80} tint="dark" style={[styles.navigationBar, style]}>
    <TouchableOpacity 
      style={styles.navButton} 
      onPress={onLeftPress}
      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
    >
      {leftIcon && <Ionicons name={leftIcon} size={Sizes.icon.sm} color={Colors.text.primary} />}
    </TouchableOpacity>
    
    <Text style={styles.navTitle}>{title}</Text>
    
    <TouchableOpacity 
      style={styles.navButton} 
      onPress={onRightPress}
      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
    >
      {rightIcon && <Ionicons name={rightIcon} size={Sizes.icon.sm} color={Colors.text.primary} />}
    </TouchableOpacity>
  </BlurView>
);

// Large Card Component
export const LargeCard = ({ children, style, gradient = false }) => {
  if (gradient) {
    return (
      <LinearGradient
        colors={[Colors.secondary, Colors.primary]}
        style={[styles.largeCard, style]}
      >
        {children}
      </LinearGradient>
    );
  }
  
  return (
    <View style={[styles.largeCard, style]}>
      {children}
    </View>
  );
};

// List Card Component
export const ListCard = ({ children, style, onPress }) => (
  <TouchableOpacity 
    style={[styles.listCard, style]} 
    onPress={onPress}
    activeOpacity={0.8}
  >
    {children}
  </TouchableOpacity>
);

// Primary Button Component
export const PrimaryButton = ({ 
  title, 
  onPress, 
  style, 
  textStyle, 
  disabled = false,
  gradient = false 
}) => {
  const ButtonComponent = gradient ? LinearGradient : TouchableOpacity;
  const buttonProps = gradient 
    ? { colors: [Colors.status.safe, Colors.status.info] }
    : {};

  return (
    <ButtonComponent
      {...buttonProps}
      style={[
        styles.primaryButton, 
        disabled && styles.disabledButton,
        style
      ]}
      onPress={disabled ? null : onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.primaryButtonText, disabled && styles.disabledText, textStyle]}>
        {title}
      </Text>
    </ButtonComponent>
  );
};

// Icon Button Component
export const IconButton = ({ 
  icon, 
  onPress, 
  style, 
  size = Sizes.icon.sm,
  color = Colors.text.primary,
  background = false 
}) => (
  <TouchableOpacity 
    style={[
      styles.iconButton, 
      background && styles.iconButtonBackground,
      style
    ]} 
    onPress={onPress}
    activeOpacity={0.7}
  >
    <Ionicons name={icon} size={size} color={color} />
  </TouchableOpacity>
);

// Status Indicator Component
export const StatusIndicator = ({ 
  status, 
  text, 
  icon, 
  style 
}) => {
  const getStatusColor = () => {
    switch (status) {
      case 'safe': return Colors.status.safe;
      case 'warning': return Colors.status.warning;
      case 'danger': return Colors.status.danger;
      default: return Colors.status.info;
    }
  };

  return (
    <View style={[styles.statusIndicator, style]}>
      <View style={[styles.statusIcon, { backgroundColor: getStatusColor() }]}>
        <Ionicons name={icon} size={Sizes.icon.sm} color={Colors.text.primary} />
      </View>
      <Text style={[styles.statusText, { color: getStatusColor() }]}>{text}</Text>
    </View>
  );
};

// Toggle Switch Component
export const ToggleSwitch = ({ 
  value, 
  onValueChange, 
  style 
}) => (
  <TouchableOpacity 
    style={[styles.toggleContainer, value && styles.toggleActive, style]}
    onPress={() => onValueChange(!value)}
    activeOpacity={0.8}
  >
    <Animated.View style={[styles.toggleThumb, value && styles.toggleThumbActive]} />
  </TouchableOpacity>
);

// Progress Ring Component
export const ProgressRing = ({ 
  progress, 
  size = 80, 
  strokeWidth = 4, 
  color = Colors.status.safe,
  style 
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (progress * circumference);

  return (
    <View style={[{ width: size, height: size }, style]}>
      {/* Background circle */}
      <View 
        style={[
          styles.progressRingBackground,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            borderWidth: strokeWidth,
          }
        ]} 
      />
      {/* Progress circle would need SVG for proper implementation */}
      {/* This is a simplified version */}
      <View 
        style={[
          styles.progressRingForeground,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            borderWidth: strokeWidth,
            borderColor: color,
            transform: [{ rotate: `${progress * 360}deg` }],
          }
        ]} 
      />
    </View>
  );
};

// Quick Action Button Component
export const QuickActionButton = ({ 
  icon, 
  label, 
  onPress, 
  color = Colors.text.secondary,
  style 
}) => (
  <TouchableOpacity style={[styles.quickActionButton, style]} onPress={onPress}>
    <View style={styles.quickActionIcon}>
      <Ionicons name={icon} size={Sizes.icon.sm} color={color} />
    </View>
    <Text style={[styles.quickActionLabel, { color }]}>{label}</Text>
  </TouchableOpacity>
);

// Glass Morphism Container
export const GlassContainer = ({ children, style, intensity = 80 }) => (
  <BlurView intensity={intensity} tint="dark" style={[styles.glassContainer, style]}>
    {children}
  </BlurView>
);

const styles = StyleSheet.create({
  // Navigation Bar
  navigationBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Layout.screenPadding,
    paddingTop: 60,
    paddingBottom: Spacing.lg,
    backgroundColor: Colors.accent.blur,
  },
  navButton: {
    width: Sizes.touchTarget,
    height: Sizes.touchTarget,
    justifyContent: 'center',
    alignItems: 'center',
  },
  navTitle: {
    ...Typography.heading,
    flex: 1,
    textAlign: 'center',
  },

  // Card Components
  largeCard: {
    backgroundColor: Colors.secondary,
    borderRadius: BorderRadius.lg,
    padding: Layout.cardPadding,
    margin: Spacing.lg,
    ...Shadows.md,
  },
  listCard: {
    backgroundColor: Colors.secondary,
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    marginHorizontal: Layout.screenPadding,
    marginVertical: Spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    ...Shadows.sm,
  },

  // Button Components
  primaryButton: {
    backgroundColor: Colors.status.safe,
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: Sizes.touchTarget,
    ...Shadows.sm,
  },
  primaryButtonText: {
    ...Typography.body,
    fontWeight: '600',
    color: Colors.text.primary,
  },
  disabledButton: {
    backgroundColor: Colors.interactive.disabled,
  },
  disabledText: {
    color: Colors.text.tertiary,
  },

  // Icon Button
  iconButton: {
    width: Sizes.touchTarget,
    height: Sizes.touchTarget,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconButtonBackground: {
    backgroundColor: Colors.accent.translucent,
    borderRadius: BorderRadius.round,
  },

  // Status Indicator
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  statusText: {
    ...Typography.body,
    fontWeight: '600',
  },

  // Toggle Switch
  toggleContainer: {
    width: 50,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.accent.translucent,
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  toggleActive: {
    backgroundColor: Colors.status.safe,
  },
  toggleThumb: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: Colors.text.primary,
    alignSelf: 'flex-start',
  },
  toggleThumbActive: {
    alignSelf: 'flex-end',
  },

  // Progress Ring
  progressRingBackground: {
    position: 'absolute',
    borderColor: Colors.accent.translucent,
  },
  progressRingForeground: {
    position: 'absolute',
    borderColor: 'transparent',
    borderTopColor: Colors.status.safe,
  },

  // Quick Action Button
  quickActionButton: {
    alignItems: 'center',
    padding: Spacing.md,
    minWidth: Sizes.touchTarget,
  },
  quickActionIcon: {
    width: Sizes.touchTarget,
    height: Sizes.touchTarget,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.accent.translucent,
    borderRadius: BorderRadius.round,
    marginBottom: Spacing.xs,
  },
  quickActionLabel: {
    ...Typography.caption,
    textAlign: 'center',
  },

  // Glass Container
  glassContainer: {
    backgroundColor: Colors.accent.blur,
    borderRadius: BorderRadius.md,
    overflow: 'hidden',
  },
});

export default {
  NavigationBar,
  LargeCard,
  ListCard,
  PrimaryButton,
  IconButton,
  StatusIndicator,
  ToggleSwitch,
  ProgressRing,
  QuickActionButton,
  GlassContainer,
  GridBackground,
};

// Export GridBackground separately as well
export { GridBackground };
