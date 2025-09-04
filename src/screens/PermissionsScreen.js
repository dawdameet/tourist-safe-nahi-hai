import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import * as Notifications from 'expo-notifications';

const PermissionsScreen = ({ navigation }) => {
  const [locationPermission, setLocationPermission] = useState(false);
  const [notificationPermission, setNotificationPermission] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const requestLocationPermission = async () => {
    try {
      setIsLoading(true);
      const { status } = await Location.requestForegroundPermissionsAsync();
      
      if (status === 'granted') {
        // Also request background location for safety features
        const backgroundStatus = await Location.requestBackgroundPermissionsAsync();
        setLocationPermission(true);
        
        if (backgroundStatus.status !== 'granted') {
          Alert.alert(
            'Background Location',
            'For the best safety experience, please enable "Allow all the time" in location settings.',
            [{ text: 'OK' }]
          );
        }
      } else {
        Alert.alert(
          'Location Permission Required',
          'This app needs location access to provide safety features and emergency assistance.',
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      console.error('Error requesting location permission:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const requestNotificationPermission = async () => {
    try {
      setIsLoading(true);
      const { status } = await Notifications.requestPermissionsAsync();
      
      if (status === 'granted') {
        setNotificationPermission(true);
      } else {
        Alert.alert(
          'Notification Permission Required',
          'This app needs notification access to send you important safety alerts.',
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      console.error('Error requesting notification permission:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const continueToRegistration = () => {
    if (locationPermission && notificationPermission) {
      navigation.navigate('Registration');
    } else {
      Alert.alert(
        'Permissions Required',
        'Both location and notification permissions are required for your safety.',
        [{ text: 'OK' }]
      );
    }
  };

  const skipPermissions = () => {
    Alert.alert(
      'Skip Permissions?',
      'Without these permissions, some safety features may not work properly. Are you sure you want to continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Continue Anyway', onPress: () => navigation.navigate('Registration') },
      ]
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <LinearGradient
        colors={['#1a1a1a', '#2a2a2a']}
        style={styles.gradient}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Ionicons name="shield-checkmark" size={60} color="#4CAF50" />
          </View>
          <Text style={styles.title}>Safety Permissions</Text>
          <Text style={styles.subtitle}>
            We need a few permissions to keep you safe
          </Text>
        </View>

        {/* Permission Cards */}
        <View style={styles.permissionsContainer}>
          {/* Location Permission */}
          <View style={styles.permissionCard}>
            <View style={styles.permissionHeader}>
              <View style={styles.permissionIcon}>
                <Ionicons 
                  name="location" 
                  size={32} 
                  color={locationPermission ? '#4CAF50' : '#888888'} 
                />
              </View>
              <View style={styles.permissionInfo}>
                <Text style={styles.permissionTitle}>Location Access</Text>
                <Text style={styles.permissionDescription}>
                  Required for safety monitoring, geofencing alerts, and emergency response
                </Text>
              </View>
              <View style={styles.permissionStatus}>
                {locationPermission ? (
                  <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />
                ) : (
                  <TouchableOpacity
                    style={styles.enableButton}
                    onPress={requestLocationPermission}
                    disabled={isLoading}
                  >
                    <Text style={styles.enableButtonText}>Enable</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
            <Text style={styles.permissionNote}>
              We use your location only for safety features. Your privacy is protected.
            </Text>
          </View>

          {/* Notification Permission */}
          <View style={styles.permissionCard}>
            <View style={styles.permissionHeader}>
              <View style={styles.permissionIcon}>
                <Ionicons 
                  name="notifications" 
                  size={32} 
                  color={notificationPermission ? '#4CAF50' : '#888888'} 
                />
              </View>
              <View style={styles.permissionInfo}>
                <Text style={styles.permissionTitle}>Notifications</Text>
                <Text style={styles.permissionDescription}>
                  Critical for safety alerts, emergency notifications, and status updates
                </Text>
              </View>
              <View style={styles.permissionStatus}>
                {notificationPermission ? (
                  <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />
                ) : (
                  <TouchableOpacity
                    style={styles.enableButton}
                    onPress={requestNotificationPermission}
                    disabled={isLoading}
                  >
                    <Text style={styles.enableButtonText}>Enable</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
            <Text style={styles.permissionNote}>
              We'll only send important safety-related notifications.
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.skipButton} onPress={skipPermissions}>
            <Text style={styles.skipButtonText}>Skip for Now</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.continueButton,
              (locationPermission && notificationPermission) 
                ? styles.continueButtonEnabled 
                : styles.continueButtonDisabled
            ]}
            onPress={continueToRegistration}
            disabled={isLoading}
          >
            <Text style={styles.continueButtonText}>Continue</Text>
            <Ionicons name="arrow-forward" size={20} color="#ffffff" />
          </TouchableOpacity>
        </View>

        {/* Privacy Note */}
        <View style={styles.privacyNote}>
          <Ionicons name="lock-closed" size={16} color="#888888" />
          <Text style={styles.privacyText}>
            Your data is encrypted and never shared with third parties
          </Text>
        </View>
      </LinearGradient>
    </ScrollView>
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
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#2a2a2a',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#cccccc',
    textAlign: 'center',
    lineHeight: 22,
  },
  permissionsContainer: {
    flex: 1,
    marginBottom: 30,
  },
  permissionCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#333333',
  },
  permissionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  permissionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#333333',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  permissionInfo: {
    flex: 1,
    marginRight: 12,
  },
  permissionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  permissionDescription: {
    fontSize: 14,
    color: '#cccccc',
    lineHeight: 20,
  },
  permissionStatus: {
    justifyContent: 'center',
  },
  enableButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  enableButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  permissionNote: {
    fontSize: 12,
    color: '#888888',
    fontStyle: 'italic',
    marginLeft: 64,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  skipButton: {
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  skipButtonText: {
    color: '#888888',
    fontSize: 16,
    fontWeight: '500',
  },
  continueButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 25,
    minWidth: 140,
    justifyContent: 'center',
  },
  continueButtonEnabled: {
    backgroundColor: '#4CAF50',
  },
  continueButtonDisabled: {
    backgroundColor: '#444444',
  },
  continueButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
  },
  privacyNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#333333',
  },
  privacyText: {
    color: '#888888',
    fontSize: 12,
    marginLeft: 8,
    textAlign: 'center',
  },
});

export default PermissionsScreen;
