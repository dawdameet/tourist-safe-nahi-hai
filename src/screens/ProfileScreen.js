import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  Switch,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GridBackground } from '../components/UIComponents';
import { Colors, Typography, Spacing, BorderRadius, Layout, Sizes, Shadows } from '../constants/theme';

const ProfileScreen = ({ navigation }) => {
  const [settings, setSettings] = useState({
    locationSharing: true,
    emergencyAlerts: true,
    offlineMode: false,
    hapticFeedback: true,
  });

  const [userInfo] = useState({
    name: 'John Doe',
    walletAddress: '0x742d35Cc6634C0532925a3b8D0C0C0532925a3b8',
    touristId: 'TSC-A7B9X2M4',
    joinDate: 'December 2024',
  });

  const toggleSetting = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const openHelpSupport = () => {
    Linking.openURL('https://google.com');
  };

  const menuItems = [
    {
      id: 'personal-information',
      title: 'Personal Information',
      icon: 'person-outline',
      onPress: () => navigation.navigate('PersonalInformation'),
    },
    {
      id: 'emergency-contacts',
      title: 'Emergency Contacts',
      icon: 'call-outline',
      onPress: () => navigation.navigate('EmergencyContacts'),
    },
    {
      id: 'blockchain-id',
      title: 'Blockchain ID',
      icon: 'cube-outline',
      onPress: () => {},
    },
  ];

  const settingsItems = [
    {
      id: 'location-sharing',
      title: 'Location Sharing',
      subtitle: 'Share location with emergency contacts',
      value: settings.locationSharing,
      onToggle: () => toggleSetting('locationSharing'),
    },
    {
      id: 'emergency-alerts',
      title: 'Emergency Alerts',
      subtitle: 'Receive safety and emergency notifications',
      value: settings.emergencyAlerts,
      onToggle: () => toggleSetting('emergencyAlerts'),
    },
    {
      id: 'offline-mode',
      title: 'Offline Mode',
      subtitle: 'Enable basic features without internet',
      value: settings.offlineMode,
      onToggle: () => toggleSetting('offlineMode'),
    },
    {
      id: 'haptic-feedback',
      title: 'Haptic Feedback',
      subtitle: 'Vibration for alerts and interactions',
      value: settings.hapticFeedback,
      onToggle: () => toggleSetting('hapticFeedback'),
    },
  ];
  
  const supportItems = [
    { id: 'help', title: 'Help & Support', icon: 'help-circle-outline', onPress: openHelpSupport },
    { id: 'privacy', title: 'Privacy Policy', icon: 'shield-checkmark-outline', onPress: () => {} },
    { id: 'terms', title: 'Terms of Service', icon: 'document-text-outline', onPress: () => {} },
  ];

  return (
    <GridBackground style={styles.container}>
      <ScrollView contentContainerStyle={styles.contentContainer}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={24} color={Colors.text.primary} />
          </TouchableOpacity>
          <Text style={styles.title}>Profile</Text>
          <View style={styles.placeholder} />
        </View>

        {/* User Info Card */}
        <View style={styles.userCard}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={40} color={Colors.text.primary} />
          </View>
          <Text style={styles.userName}>{userInfo.name}</Text>
          <Text style={styles.joinDate}>Member since {userInfo.joinDate}</Text>
          <View style={styles.walletInfo}>
            <Ionicons name="wallet-outline" size={16} color={Colors.text.tertiary} />
            <Text style={styles.walletText}>
              {userInfo.walletAddress.substring(0, 6)}...{userInfo.walletAddress.substring(userInfo.walletAddress.length - 4)}
            </Text>
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.section}>
          {menuItems.map((item) => (
            <TouchableOpacity key={item.id} style={styles.menuItem} onPress={item.onPress}>
              <Ionicons name={item.icon} size={22} color={Colors.text.secondary} />
              <Text style={styles.menuTitle}>{item.title}</Text>
              <Ionicons name="chevron-forward" size={20} color={Colors.text.tertiary} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>
          {settingsItems.map((item) => (
            <View key={item.id} style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>{item.title}</Text>
                <Text style={styles.settingSubtitle}>{item.subtitle}</Text>
              </View>
              <Switch
                value={item.value}
                onValueChange={item.onToggle}
                trackColor={{ false: Colors.secondary, true: Colors.status.safe }}
                thumbColor={Colors.text.primary}
              />
            </View>
          ))}
        </View>
        
        {/* Support */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>
          {supportItems.map((item) => (
            <TouchableOpacity key={item.id} style={styles.menuItem} onPress={item.onPress}>
              <Ionicons name={item.icon} size={22} color={Colors.text.secondary} />
              <Text style={styles.menuTitle}>{item.title}</Text>
              <Ionicons name="chevron-forward" size={20} color={Colors.text.tertiary} />
            </TouchableOpacity>
          ))}
        </View>

        {/* App Version */}
        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>v1.0.0</Text>
        </View>
      </ScrollView>
    </GridBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  contentContainer: {
    paddingBottom: Spacing.xxxxl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingBottom: Spacing.xl,
    paddingHorizontal: Layout.screenPadding,
    backgroundColor: "#000000",
    
  },
  backButton: {
    width: Sizes.touchTarget,
    height: Sizes.touchTarget,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  title: {
    ...Typography.heading,
  },
  placeholder: {
    width: Sizes.touchTarget,
  },
  userCard: {
    alignItems: 'center',
    paddingVertical: Spacing.xxxl,
    marginHorizontal: Layout.screenPadding,
    backgroundColor: Colors.primary,
    borderColor: Colors.secondary,
    borderWidth: 2,
    borderRadius: BorderRadius.lg,
    marginBottom: Layout.sectionGap,
    ...Shadows.sm,
    
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  userName: {
    ...Typography.heading,
    fontSize: 22,
  },
  joinDate: {
    ...Typography.caption,
    color: Colors.text.tertiary,
    marginTop: Spacing.xs,
    marginBottom: Spacing.md,
  },
  walletInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.secondary,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.round,
  },
  walletText: {
    ...Typography.label,
    fontFamily: 'monospace',
    marginLeft: Spacing.sm,
    color: Colors.text.secondary,
  },
  section: {
    marginBottom: Layout.sectionGap,
    marginHorizontal: Layout.screenPadding,
  },
  sectionTitle: {
    ...Typography.body,
    color: Colors.text.tertiary,
    marginBottom: Spacing.md,
    paddingHorizontal: Spacing.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    borderWidth: 2,
    borderColor: Colors.secondary,
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
    
  },
  menuTitle: {
    ...Typography.body,
    flex: 1,
    marginLeft: Spacing.lg,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.lg,
    backgroundColor: Colors.primary,
    borderWidth: 2,
    borderColor: Colors.secondary,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
  },
  settingInfo: {
    flex: 1,
    marginRight: Spacing.lg,
  },
  settingTitle: {
    ...Typography.body,
  },
  settingSubtitle: {
    ...Typography.caption,
    marginTop: Spacing.xs,
  },
  versionContainer: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
  },
  versionText: {
    ...Typography.label,
  },
});

export default ProfileScreen;