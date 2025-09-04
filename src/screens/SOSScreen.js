import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import * as Location from 'expo-location';
import { GridBackground } from '../components/UIComponents';

const { width, height } = Dimensions.get('window');

const SOSScreen = ({ navigation }) => {
  const [countdown, setCountdown] = useState(10);
  const [isActive, setIsActive] = useState(false);
  const [location, setLocation] = useState(null);
  const pulseAnimation = useRef(new Animated.Value(1)).current;
  const countdownAnimation = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    getCurrentLocation();
    startCountdown();
    startPulseAnimation();
    
    // Haptic feedback
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    
    return () => {
      pulseAnimation.stopAnimation();
      countdownAnimation.stopAnimation();
    };
  }, []);

  const getCurrentLocation = async () => {
    try {
      const currentLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      setLocation(currentLocation.coords);
    } catch (error) {
      console.error('Error getting location:', error);
    }
  };

  const startCountdown = () => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          activateSOS();
          return 0;
        }
        // Haptic feedback for each second
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        return prev - 1;
      });
    }, 1000);
  };

  const startPulseAnimation = () => {
    const pulse = () => {
      Animated.sequence([
        Animated.timing(pulseAnimation, {
          toValue: 1.2,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnimation, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ]).start(() => {
        if (countdown > 0) {
          pulse();
        }
      });
    };
    pulse();
  };

  const activateSOS = () => {
    setIsActive(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    
    // Simulate sending SOS alerts
    sendSOSAlerts();
    
    // Show success message after a delay
    setTimeout(() => {
      Alert.alert(
        'SOS Activated',
        'Emergency services have been notified. Your emergency contacts have been alerted with your location.',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ],
        { cancelable: false }
      );
    }, 2000);
  };

  const sendSOSAlerts = () => {
    // This would normally send alerts to:
    // 1. Local emergency services
    // 2. Emergency contacts
    // 3. Hotel/accommodation
    // 4. Tourist safety authorities
    console.log('Sending SOS alerts...');
    console.log('Location:', location);
  };

  const cancelSOS = () => {
    Alert.alert(
      'Cancel SOS?',
      'Are you sure you want to cancel the emergency alert?',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: () => navigation.goBack(),
        },
      ]
    );
  };

  return (
    <GridBackground style={styles.container}>
      <LinearGradient
        colors={['#FF4444', '#CC0000', '#990000']}
        style={styles.gradient}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerText}>EMERGENCY SOS</Text>
          {!isActive && (
            <TouchableOpacity style={styles.cancelButton} onPress={cancelSOS}>
              <Ionicons name="close" size={24} color="#ffffff" />
            </TouchableOpacity>
          )}
        </View>

        {/* Main Content */}
        <View style={styles.content}>
          {!isActive ? (
            <>
              {/* Countdown */}
              <Animated.View
                style={[
                  styles.countdownContainer,
                  {
                    transform: [{ scale: pulseAnimation }],
                  },
                ]}
              >
                <Text style={styles.countdownNumber}>{countdown}</Text>
              </Animated.View>
              
              <Text style={styles.countdownText}>
                Emergency services will be contacted in
              </Text>
              
              <View style={styles.messageContainer}>
                <Ionicons name="warning" size={24} color="#ffffff" />
                <Text style={styles.message}>
                  Help is on the way. Stay calm and stay safe.
                </Text>
              </View>
            </>
          ) : (
            <>
              {/* Activated State */}
              <View style={styles.activatedContainer}>
                <Animated.View
                  style={[
                    styles.activatedIcon,
                    {
                      transform: [{ scale: pulseAnimation }],
                    },
                  ]}
                >
                  <Ionicons name="checkmark-circle" size={80} color="#ffffff" />
                </Animated.View>
                
                <Text style={styles.activatedTitle}>SOS ACTIVATED</Text>
                <Text style={styles.activatedMessage}>
                  Emergency services have been notified.{'\n'}
                  Your location has been shared.
                </Text>
              </View>
            </>
          )}
        </View>

        {/* Location Info */}
        {location && (
          <View style={styles.locationContainer}>
            <Ionicons name="location" size={16} color="#ffffff" />
            <Text style={styles.locationText}>
              Location: {location.latitude.toFixed(6)}, {location.longitude.toFixed(6)}
            </Text>
          </View>
        )}

        {/* Cancel Button */}
        {!isActive && countdown > 0 && (
          <TouchableOpacity style={styles.cancelSOSButton} onPress={cancelSOS}>
            <Text style={styles.cancelSOSText}>Cancel Emergency</Text>
          </TouchableOpacity>
        )}

        {/* Contact Info */}
        <View style={styles.contactInfo}>
          <Text style={styles.contactTitle}>Emergency Contacts Notified:</Text>
          <View style={styles.contactItem}>
            <Ionicons name="call" size={16} color="#ffffff" />
            <Text style={styles.contactText}>Local Emergency Services</Text>
          </View>
          <View style={styles.contactItem}>
            <Ionicons name="person" size={16} color="#ffffff" />
            <Text style={styles.contactText}>Your Emergency Contact</Text>
          </View>
          <View style={styles.contactItem}>
            <Ionicons name="business" size={16} color="#ffffff" />
            <Text style={styles.contactText}>Hotel/Accommodation</Text>
          </View>
        </View>

        {/* Safety Tips */}
        {isActive && (
          <View style={styles.safetyTips}>
            <Text style={styles.safetyTitle}>While waiting for help:</Text>
            <Text style={styles.safetyTip}>• Stay in a safe, visible location</Text>
            <Text style={styles.safetyTip}>• Keep your phone charged</Text>
            <Text style={styles.safetyTip}>• Follow local emergency procedures</Text>
          </View>
        )}
      </LinearGradient>
    </GridBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    paddingHorizontal: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 20,
  },
  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    letterSpacing: 2,
  },
  cancelButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  countdownContainer: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
    borderWidth: 4,
    borderColor: '#ffffff',
  },
  countdownNumber: {
    fontSize: 80,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  countdownText: {
    fontSize: 18,
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 30,
    fontWeight: '500',
  },
  messageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: 20,
    borderRadius: 16,
    marginBottom: 40,
  },
  message: {
    fontSize: 16,
    color: '#ffffff',
    marginLeft: 12,
    flex: 1,
    textAlign: 'center',
    fontWeight: '500',
  },
  activatedContainer: {
    alignItems: 'center',
  },
  activatedIcon: {
    marginBottom: 30,
  },
  activatedTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 20,
    letterSpacing: 2,
  },
  activatedMessage: {
    fontSize: 18,
    color: '#ffffff',
    textAlign: 'center',
    lineHeight: 26,
    fontWeight: '500',
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: 12,
    borderRadius: 12,
    marginBottom: 20,
  },
  locationText: {
    color: '#ffffff',
    fontSize: 12,
    marginLeft: 8,
    fontFamily: 'monospace',
  },
  cancelSOSButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 25,
    alignSelf: 'center',
    marginBottom: 30,
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  cancelSOSText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  contactInfo: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
  },
  contactTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 12,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  contactText: {
    color: '#ffffff',
    fontSize: 14,
    marginLeft: 12,
  },
  safetyTips: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: 20,
    borderRadius: 16,
    marginBottom: 40,
  },
  safetyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 12,
  },
  safetyTip: {
    color: '#ffffff',
    fontSize: 14,
    marginBottom: 6,
    lineHeight: 20,
  },
});

export default SOSScreen;
