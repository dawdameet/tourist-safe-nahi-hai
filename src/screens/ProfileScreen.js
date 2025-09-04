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
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { GridBackground } from '../components/UIComponents';

const ProfileScreen = ({ navigation }) => {
  const [settings, setSettings] = useState({
    locationSharing: true,
    emergencyAlerts: true,
    offlineMode: false,
    hapticFeedback: true,
  });

  const mockUserData = {
    name: 'John Doe',
    emergencyContact: 'Jane Doe - +1 (555) 123-4567',
    walletAddress: '0x742d35Cc6634C0532925a3b8D0C0C0532925a3b8',
    touristId: 'TSC-A7B9X2M4',
    joinDate: 'December 2024',
  };

  const toggleSetting = (key) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const testSOS = () => {
    Alert.alert(
      'Test SOS',
      'This will send a test emergency alert to your contacts. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Send Test',
          onPress: () => {
            Alert.alert('Test Alert Sent', 'Your emergency contacts have received a test alert.');
          },
        },
      ]
    );
  };

  const viewBlockchainId = () => {
    const polygonscanUrl = `https://polygonscan.com/token/0x742d35Cc6634C0532925a3b8D0C0C0532925a3b8`;
    Alert.alert(
      'Blockchain ID',
      `Tourist ID: ${mockUserData.touristId}\n\nView on Polygonscan?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'View on Polygonscan',
          onPress: () => Linking.openURL(polygonscanUrl),
        },
      ]
    );
  };

  const manageOfflineMaps = () => {
    Alert.alert(
      'Offline Maps',
      'Download maps for offline use when you have no internet connection.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Download Current Area', onPress: () => {} },
        { text: 'Manage Downloads', onPress: () => {} },
      ]
    );
  };

  const updateEmergencyContact = () => {
    Alert.alert(
      'Update Emergency Contact',
      'This feature would allow you to update your emergency contact information.',
      [{ text: 'OK' }]
    );
  };

  const menuItems = [
    {
      id: 'emergency-contact',
      title: 'Emergency Contact',
      subtitle: mockUserData.emergencyContact,
      icon: 'call',
      color: '#4CAF50',
      onPress: updateEmergencyContact,
    },
    {
      id: 'blockchain-id',
      title: 'Blockchain ID',
      subtitle: mockUserData.touristId,
      icon: 'cube',
      color: '#8B5CF6',
      onPress: viewBlockchainId,
    },
    {
      id: 'offline-maps',
      title: 'Offline Maps',
      subtitle: 'Download areas for offline use',
      icon: 'map',
      color: '#2196F3',
      onPress: manageOfflineMaps,
    },
    {
      id: 'test-sos',
      title: 'Test SOS',
      subtitle: 'Send a test emergency alert',
      icon: 'medical',
      color: '#FF5722',
      onPress: testSOS,
    },
  ];

  return (
    <GridBackground>
      <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <LinearGradient colors={['#1a1a1a', '#2a2a2a']} style={styles.gradient}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="chevron-back" size={24} color="#ffffff" />
          </TouchableOpacity>
          <Text style={styles.title}>Profile & Settings</Text>
          <View style={styles.placeholder} />
        </View>

        {/* User Info Card */}
        <View style={styles.userCard}>
          <View style={styles.avatarContainer}>
            <Ionicons name="person-circle" size={80} color="#4CAF50" />
          </View>
          <Text style={styles.userName}>{mockUserData.name}</Text>
          <Text style={styles.userSubtitle}>Tourist Safety Member</Text>
          <Text style={styles.joinDate}>Member since {mockUserData.joinDate}</Text>
          
          <View style={styles.walletInfo}>
            <Ionicons name="wallet" size={16} color="#8B5CF6" />
            <Text style={styles.walletText}>
              {mockUserData.walletAddress.substring(0, 6)}...
              {mockUserData.walletAddress.substring(mockUserData.walletAddress.length - 4)}
            </Text>
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.menuItem}
              onPress={item.onPress}
            >
              <View style={[styles.menuIcon, { backgroundColor: item.color }]}>
                <Ionicons name={item.icon} size={24} color="#ffffff" />
              </View>
              <View style={styles.menuContent}>
                <Text style={styles.menuTitle}>{item.title}</Text>
                <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#666666" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Settings */}
        <View style={styles.settingsContainer}>
          <Text style={styles.sectionTitle}>Safety Settings</Text>
          
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingTitle}>Location Sharing</Text>
              <Text style={styles.settingSubtitle}>Share location with emergency contacts</Text>
            </View>
            <Switch
              value={settings.locationSharing}
              onValueChange={() => toggleSetting('locationSharing')}
              trackColor={{ false: '#333333', true: '#4CAF50' }}
              thumbColor={settings.locationSharing ? '#ffffff' : '#666666'}
            />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingTitle}>Emergency Alerts</Text>
              <Text style={styles.settingSubtitle}>Receive safety and emergency notifications</Text>
            </View>
            <Switch
              value={settings.emergencyAlerts}
              onValueChange={() => toggleSetting('emergencyAlerts')}
              trackColor={{ false: '#333333', true: '#4CAF50' }}
              thumbColor={settings.emergencyAlerts ? '#ffffff' : '#666666'}
            />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingTitle}>Offline Mode</Text>
              <Text style={styles.settingSubtitle}>Enable basic safety features without internet</Text>
            </View>
            <Switch
              value={settings.offlineMode}
              onValueChange={() => toggleSetting('offlineMode')}
              trackColor={{ false: '#333333', true: '#4CAF50' }}
              thumbColor={settings.offlineMode ? '#ffffff' : '#666666'}
            />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingTitle}>Haptic Feedback</Text>
              <Text style={styles.settingSubtitle}>Vibration for alerts and interactions</Text>
            </View>
            <Switch
              value={settings.hapticFeedback}
              onValueChange={() => toggleSetting('hapticFeedback')}
              trackColor={{ false: '#333333', true: '#4CAF50' }}
              thumbColor={settings.hapticFeedback ? '#ffffff' : '#666666'}
            />
          </View>
        </View>

        {/* Support Section */}
        <View style={styles.supportContainer}>
          <Text style={styles.sectionTitle}>Support & Info</Text>
          
          <TouchableOpacity style={styles.supportItem}>
            <Ionicons name="help-circle" size={24} color="#2196F3" />
            <Text style={styles.supportText}>Help & FAQ</Text>
            <Ionicons name="chevron-forward" size={20} color="#666666" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.supportItem}>
            <Ionicons name="shield-checkmark" size={24} color="#4CAF50" />
            <Text style={styles.supportText}>Privacy Policy</Text>
            <Ionicons name="chevron-forward" size={20} color="#666666" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.supportItem}>
            <Ionicons name="document-text" size={24} color="#FF9800" />
            <Text style={styles.supportText}>Terms of Service</Text>
            <Ionicons name="chevron-forward" size={20} color="#666666" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.supportItem}>
            <Ionicons name="mail" size={24} color="#8B5CF6" />
            <Text style={styles.supportText}>Contact Support</Text>
            <Ionicons name="chevron-forward" size={20} color="#666666" />
          </TouchableOpacity>
        </View>

        {/* App Version */}
        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>Tourist Safety Companion v1.0.0</Text>
          <Text style={styles.versionSubtext}>Built with ❤️ for your safety</Text>
        </View>
      </LinearGradient>
      </ScrollView>
    </GridBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  contentContainer: {
    flexGrow: 1,
  },
  gradient: {
    flex: 1,
    paddingHorizontal: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2a2a2a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#ffffff',
  },
  placeholder: {
    width: 40,
  },
  userCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#333333',
  },
  avatarContainer: {
    marginBottom: 16,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  userSubtitle: {
    fontSize: 16,
    color: '#4CAF50',
    fontWeight: '500',
    marginBottom: 8,
  },
  joinDate: {
    fontSize: 14,
    color: '#888888',
    marginBottom: 16,
  },
  walletInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#333333',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  walletText: {
    color: '#cccccc',
    fontSize: 12,
    fontFamily: 'monospace',
    marginLeft: 6,
  },
  menuContainer: {
    marginBottom: 32,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#333333',
  },
  menuIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  menuSubtitle: {
    fontSize: 14,
    color: '#888888',
  },
  settingsContainer: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 16,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#333333',
  },
  settingInfo: {
    flex: 1,
    marginRight: 16,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#ffffff',
    marginBottom: 4,
  },
  settingSubtitle: {
    fontSize: 14,
    color: '#888888',
  },
  supportContainer: {
    marginBottom: 32,
  },
  supportItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#333333',
  },
  supportText: {
    flex: 1,
    fontSize: 16,
    color: '#ffffff',
    marginLeft: 16,
  },
  versionContainer: {
    alignItems: 'center',
    paddingVertical: 24,
    borderTopWidth: 1,
    borderTopColor: '#333333',
    marginBottom: 40,
  },
  versionText: {
    fontSize: 14,
    color: '#888888',
    marginBottom: 4,
  },
  versionSubtext: {
    fontSize: 12,
    color: '#666666',
    fontStyle: 'italic',
  },
});

export default ProfileScreen;
