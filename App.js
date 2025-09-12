import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Alert,
  Modal,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import MapView, { Marker, Circle } from 'react-native-maps';
import { GridBackground } from './src/components/UIComponents';
import { ClerkProvider, useAuth, useUser } from '@clerk/clerk-expo';
import { tokenCache } from '@clerk/clerk-expo/token-cache';
import SignInScreen from './src/screens/SignInScreen';
import SignUpScreen from './src/screens/SignUpScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import PersonalInformationScreen from './src/screens/PersonalInformationScreen';
import EmergencyContactsScreen from './src/screens/EmergencyContactsScreen';
import * as Location from 'expo-location';
import { threatZones, getNearbyThreatZones } from './src/data/threat_zones';
import 'react-native-url-polyfill/auto';

const { width, height } = Dimensions.get('window');

// Main App Component with Authentication
function MainApp() {
  const { isSignedIn, isLoaded, signOut } = useAuth();
  const { user } = useUser();
  const [currentScreen, setCurrentScreen] = useState('onboarding');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [authScreen, setAuthScreen] = useState('signin'); // 'signin' or 'signup'
  const [userProfile, setUserProfile] = useState({
    name: '',
    emergencyContact: '',
    hasWallet: false,
  });
  const [showFullScreenMap, setShowFullScreenMap] = useState(false);
  
  // Location state
  const [location, setLocation] = useState(null);
  const [locationPermission, setLocationPermission] = useState(null);
  const [locationError, setLocationError] = useState(null);
  const [locationSubscription, setLocationSubscription] = useState(null);

  // Animated loader state
  const [spinValue] = useState(new Animated.Value(0));
  const [pulseValue] = useState(new Animated.Value(1));

  // Animated loader effects
  useEffect(() => {
    // Spinning animation
    const spinAnimation = Animated.loop(
      Animated.timing(spinValue, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: true,
      })
    );

    // Pulsing animation
    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseValue, {
          toValue: 1.2,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseValue, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );

    spinAnimation.start();
    pulseAnimation.start();

    return () => {
      spinAnimation.stop();
      pulseAnimation.stop();
    };
  }, []);

  // Handle authentication state and persistent login
  useEffect(() => {
    if (isSignedIn) {
      requestLocationPermission();
      // Skip onboarding if user is already signed in
      if (currentScreen === 'onboarding' || currentScreen === 'auth') {
        setCurrentScreen('home');
      }
    } else {
      // User is not signed in, stop location tracking
      if (locationSubscription) {
        locationSubscription.remove();
        setLocationSubscription(null);
      }
      setLocation(null);
      setLocationError(null);
      // Reset to onboarding for signed out users
      if (currentScreen === 'home' || currentScreen === 'profile') {
        setCurrentScreen('onboarding');
      }
    }
  }, [isSignedIn]);

  // Cleanup location subscription on unmount
  useEffect(() => {
    return () => {
      if (locationSubscription) {
        locationSubscription.remove();
      }
    };
  }, [locationSubscription]);

  // Show loading while Clerk is initializing - moved after all hooks
  if (!isLoaded) {
    const spin = spinValue.interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', '360deg'],
    });

    return (
      <LinearGradient
        colors={['#000000', '#111111', '#000000']}
        style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}
      >
        <GridBackground />
        
        {/* Animated Loader */}
        <View style={styles.loaderContainer}>
          {/* Spinning outer ring */}
          <Animated.View
            style={[
              styles.spinnerOuter,
              {
                transform: [{ rotate: spin }],
              },
            ]}
          >
            <View style={styles.spinnerRing} />
          </Animated.View>

          {/* Pulsing center icon */}
          <Animated.View
            style={[
              styles.loaderCenter,
              {
                transform: [{ scale: pulseValue }],
              },
            ]}
          >
            <Ionicons name="shield-checkmark" size={32} color="#22c55e" />
          </Animated.View>
        </View>

        {/* Loading text */}
        <Text style={styles.loadingText}>Initializing SafeGuard</Text>
        <Text style={styles.loadingSubtext}>Setting up your safety network...</Text>
      </LinearGradient>
    );
  }

  const requestLocationPermission = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      setLocationPermission(status);
      
      if (status === 'granted') {
        startLocationTracking();
      } else {
        setLocationError('Location permission denied');
        Alert.alert(
          'Location Permission Required',
          'This app needs location access to show your position on the map and provide safety features.',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Open Settings', onPress: () => Location.requestForegroundPermissionsAsync() }
          ]
        );
      }
    } catch (error) {
      setLocationError('Failed to request location permission');
      console.error('Location permission error:', error);
    }
  };

  const startLocationTracking = async () => {
    try {
      // Get initial location
      const initialLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      setLocation(initialLocation);

      // Start watching location changes
      const subscription = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 5000, // Update every 5 seconds
          distanceInterval: 10, // Update when moved 10 meters
        },
        (newLocation) => {
          setLocation(newLocation);
        }
      );
      
      setLocationSubscription(subscription);
    } catch (error) {
      setLocationError('Failed to get location');
      console.error('Location tracking error:', error);
    }
  };

  // Get nearby threats dynamically based on user location
  const getNearbyThreats = () => {
    if (!location) return [];
    
    const nearbyZones = getNearbyThreatZones(
      location.coords.latitude,
      location.coords.longitude,
      5000 // 5km radius for active threats
    );

    return nearbyZones.map(zone => {
      // Calculate distance from user
      const distance = calculateDistance(
        location.coords.latitude,
        location.coords.longitude,
        zone.coordinates.latitude,
        zone.coordinates.longitude
      );

      return {
        id: zone.id,
        type: zone.type,
        severity: zone.severity,
        title: zone.name,
        location: `${(distance / 1000).toFixed(1)} km away`,
        time: getTimeAgo(zone.lastUpdated),
        icon: getThreatIcon(zone.type),
        color: zone.color,
        reportCount: zone.reportCount
      };
    }).sort((a, b) => {
      // Sort by severity (high first) then by distance
      const severityOrder = { high: 3, medium: 2, low: 1 };
      if (severityOrder[a.severity] !== severityOrder[b.severity]) {
        return severityOrder[b.severity] - severityOrder[a.severity];
      }
      return parseFloat(a.location) - parseFloat(b.location);
    });
  };

  // Helper function to calculate distance
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371e3; // Earth's radius in meters
    const φ1 = lat1 * Math.PI/180;
    const φ2 = lat2 * Math.PI/180;
    const Δφ = (lat2-lat1) * Math.PI/180;
    const Δλ = (lon2-lon1) * Math.PI/180;

    const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
            Math.cos(φ1) * Math.cos(φ2) *
            Math.sin(Δλ/2) * Math.sin(Δλ/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

    return R * c; // Distance in meters
  };

  // Helper function to get appropriate icon for threat type
  const getThreatIcon = (type) => {
    switch (type) {
      case 'crime': return 'warning-outline';
      case 'traffic': return 'car-outline';
      case 'weather': return 'thunderstorm-outline';
      case 'scam': return 'alert-circle-outline';
      case 'construction': return 'construct-outline';
      case 'crowd': return 'people-outline';
      default: return 'alert-outline';
    }
  };

  // Helper function to format time ago
  const getTimeAgo = (timestamp) => {
    const now = new Date();
    const past = new Date(timestamp);
    const diffMs = now - past;
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMins = Math.floor(diffMs / (1000 * 60));

    if (diffHours > 24) {
      const diffDays = Math.floor(diffHours / 24);
      return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    } else if (diffHours > 0) {
      return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    } else if (diffMins > 0) {
      return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
    } else {
      return 'Just now';
    }
  };

  const activeThreats = getNearbyThreats();

  const slides = [
    {
      id: 1,
      title: 'Stay Safe',
      subtitle: 'Your Digital Guardian',
      description: 'Advanced safety monitoring with real-time location tracking and emergency alerts.',
      icon: 'shield-checkmark-outline',
    },
    {
      id: 2,
      title: 'Instant Help',
      subtitle: 'One-Tap Emergency',
      description: 'Quick SOS activation sends your location to emergency contacts and services.',
      icon: 'flash-outline',
    },
    {
      id: 3,
      title: 'Always Connected',
      subtitle: 'Blockchain Identity',
      description: 'Secure digital identity with offline capabilities for complete peace of mind.',
      icon: 'link-outline',
    },
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      setCurrentScreen('auth');
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  // Dynamic map region based on user location or default
  const mapRegion = location ? {
    latitude: location.coords.latitude,
    longitude: location.coords.longitude,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  } : {
    latitude: 37.78825,
    longitude: -122.4324,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  };

  const renderMapView = (isFullScreen = false) => (
    <MapView
      style={isFullScreen ? styles.fullScreenMap : styles.map}
      region={mapRegion}
      mapType="standard"
      showsUserLocation={true}
      showsMyLocationButton={isFullScreen}
      showsCompass={isFullScreen}
      showsScale={isFullScreen}
      showsBuildings={true}
      showsTraffic={false}
      showsIndoors={false}
      showsPointsOfInterest={true}
      toolbarEnabled={false}
      followsUserLocation={true}
    >
      {/* User location marker with real GPS coordinates */}
      {location && (
        <Marker
          coordinate={{
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
          }}
          title="Your Location"
          description={`Accuracy: ${Math.round(location.coords.accuracy)}m`}
        >
          <View style={styles.userMarker}>
            <View style={styles.userMarkerInner} />
          </View>
        </Marker>
      )}
      
      {/* Safety radius circle around user */}
      {location && (
        <Circle
          center={{
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
          }}
          radius={500}
          strokeColor="rgba(34, 197, 94, 0.5)"
          fillColor="rgba(34, 197, 94, 0.1)"
          strokeWidth={2}
        />
      )}
      
      {/* Render threat zones from threat_zones.js */}
      {location && getNearbyThreatZones(
        location.coords.latitude, 
        location.coords.longitude, 
        10000 // 10km radius
      ).map((zone) => (
        <Circle
          key={zone.id}
          center={{
            latitude: zone.coordinates.latitude,
            longitude: zone.coordinates.longitude,
          }}
          radius={zone.radius}
          strokeColor={zone.strokeColor}
          fillColor={zone.fillColor}
          strokeWidth={2}
        />
      ))}
      
      {/* Render threat zone markers */}
      {location && getNearbyThreatZones(
        location.coords.latitude, 
        location.coords.longitude, 
        10000
      ).map((zone) => (
        <Marker
          key={`marker-${zone.id}`}
          coordinate={{
            latitude: zone.coordinates.latitude,
            longitude: zone.coordinates.longitude,
          }}
          title={zone.name}
          description={`${zone.description} | Reports: ${zone.reportCount}`}
        >
          <View style={[styles.threatMarker, { backgroundColor: zone.color }]}>
            <Ionicons 
              name={
                zone.type === 'crime' ? 'warning' :
                zone.type === 'traffic' ? 'car' :
                zone.type === 'weather' ? 'rainy' :
                zone.type === 'scam' ? 'alert-circle' :
                zone.type === 'construction' ? 'construct' :
                zone.type === 'crowd' ? 'people' : 'alert'
              } 
              size={16} 
              color="#ffffff" 
            />
          </View>
        </Marker>
      ))}
    </MapView>
  );

  const activateSOS = () => {
    const locationText = location 
      ? `Location: ${location.coords.latitude.toFixed(6)}, ${location.coords.longitude.toFixed(6)}`
      : 'Location: Unable to determine';
    
    Alert.alert(
      'SOS ACTIVATED',
      `Emergency services have been notified. Your emergency contacts have been alerted with your location.\n\n${locationText}`,
      [
        {
          text: 'OK',
          onPress: () => {},
        },
      ]
    );
  };

  const renderOnboarding = () => (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.skipButton}
        onPress={() => setCurrentScreen('auth')}
      >
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      <View style={styles.slide}>
        <View style={styles.iconContainer}>
          <View style={styles.iconCircle}>
            <Ionicons name={slides[currentSlide].icon} size={48} color="#ffffff" />
          </View>
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.title}>{slides[currentSlide].title}</Text>
          <Text style={styles.subtitle}>{slides[currentSlide].subtitle}</Text>
          <Text style={styles.description}>{slides[currentSlide].description}</Text>
        </View>
      </View>

      <View style={styles.pagination}>
        {slides.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              index === currentSlide ? styles.activeDot : styles.inactiveDot,
            ]}
          />
        ))}
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.backButton, { opacity: currentSlide === 0 ? 0.5 : 1 }]}
          onPress={prevSlide}
          disabled={currentSlide === 0}
        >
          <Ionicons name="chevron-back" size={16} color="#ffffff" />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.nextButton} onPress={nextSlide}>
          <Text style={styles.nextText}>
            {currentSlide === slides.length - 1 ? 'Get Started' : 'Next'}
          </Text>
          <Ionicons name="chevron-forward" size={16} color="#000000" />
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderHome = () => (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.statusBadge}>
          <View style={[styles.statusDot, { backgroundColor: '#ffffff' }]} />
          <Text style={styles.statusBadgeText}>Protected</Text>
        </View>
        <View style={styles.headerButtons}>
          <TouchableOpacity 
            style={styles.headerButton}
            onPress={() => setCurrentScreen('profile')}
          >
            <Ionicons name="person-outline" size={16} color="#ffffff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="settings-outline" size={16} color="#ffffff" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Map Card */}
      <View style={styles.mapCard}>
        <View style={styles.mapHeader}>
          <Text style={styles.mapTitle}>Safety Monitor</Text>
          <View style={styles.statusIndicator}>
            <View style={[styles.statusDot, { 
              backgroundColor: location ? '#22c55e' : locationError ? '#ef4444' : '#fbbf24' 
            }]} />
            <Text style={styles.statusLabel}>
              {location ? 'GPS Active' : locationError ? 'GPS Error' : 'Locating...'}
            </Text>
          </View>
        </View>
        <View style={styles.mapContainer}>
          {renderMapView(false)}
          <TouchableOpacity 
            style={styles.fullScreenButton}
            onPress={() => setShowFullScreenMap(true)}
          >
            <Ionicons name="expand-outline" size={16} color="#ffffff" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Threats Section */}
      <View style={styles.threatsCard}>
        <View style={styles.threatsHeader}>
          <Text style={styles.threatsTitle}>Active Threats</Text>
          <View style={styles.threatCount}>
            <Text style={styles.threatCountText}>{activeThreats.length}</Text>
          </View>
        </View>
        <ScrollView 
          style={styles.threatsScrollContainer}
          showsVerticalScrollIndicator={false}
          nestedScrollEnabled={true}
        >
          {activeThreats.length === 0 ? (
            <View style={styles.noThreatsContainer}>
              <Ionicons name="shield-checkmark" size={32} color="#22c55e" />
              <Text style={styles.noThreatsText}>No active threats in your area</Text>
              <Text style={styles.noThreatsSubtext}>You're in a safe zone</Text>
            </View>
          ) : (
            activeThreats.map((threat) => (
              <View key={threat.id} style={styles.threatItem}>
                <View style={[styles.threatIcon, { backgroundColor: threat.color + '20' }]}>
                  <Ionicons name={threat.icon} size={16} color={threat.color} />
                </View>
                <View style={styles.threatContent}>
                  <Text style={styles.threatTitle}>{threat.title}</Text>
                  <Text style={styles.threatLocation}>{threat.location} • {threat.time}</Text>
                </View>
                <View style={[styles.severityDot, { backgroundColor: threat.color }]} />
              </View>
            ))
          )}
        </ScrollView>
      </View>


    </ScrollView>
  );

  const renderAuth = () => {
    if (authScreen === 'signin') {
      return (
        <SignInScreen
          onNavigateToSignUp={() => setAuthScreen('signup')}
          onSignInSuccess={() => setCurrentScreen('home')}
        />
      );
    } else {
      return (
        <SignUpScreen
          onNavigateToSignIn={() => setAuthScreen('signin')}
          onSignUpSuccess={() => setCurrentScreen('home')}
        />
      );
    }
  };

  const renderProfile = () => (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => setCurrentScreen('home')}
        >
          <Ionicons name="chevron-back" size={20} color="#ffffff" />
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity style={styles.headerButton}>
          <Ionicons name="settings-outline" size={16} color="#ffffff" />
        </TouchableOpacity>
      </View>

      {/* Profile Info */}
      <View style={styles.profileCard}>
        <View style={styles.profileAvatar}>
          <Ionicons name="person" size={32} color="#ffffff" />
        </View>
        <Text style={styles.profileName}>
          {user?.firstName && user?.lastName 
            ? `${user.firstName} ${user.lastName}` 
            : user?.emailAddresses?.[0]?.emailAddress || 'Tourist User'}
        </Text>
        <Text style={styles.profileEmail}>
          {user?.emailAddresses?.[0]?.emailAddress || 'tourist@example.com'}
        </Text>
        <View style={styles.profileBadge}>
          <Ionicons name="shield-checkmark" size={12} color="#ffffff" />
          <Text style={styles.profileBadgeText}>Verified Tourist</Text>
        </View>
      </View>

      {/* Profile Options */}
      <View style={styles.profileOptions}>
        <TouchableOpacity style={styles.profileOption}>
          <View style={styles.profileOptionIcon}>
            <Ionicons name="person-outline" size={16} color="#ffffff" />
          </View>
          <Text style={styles.profileOptionText}>Personal Information</Text>
          <Ionicons name="chevron-forward" size={16} color="#666666" />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.profileOption}>
          <View style={styles.profileOptionIcon}>
            <Ionicons name="call-outline" size={16} color="#ffffff" />
          </View>
          <Text style={styles.profileOptionText}>Emergency Contacts</Text>
          <Ionicons name="chevron-forward" size={16} color="#666666" />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.profileOption}>
          <View style={styles.profileOptionIcon}>
            <Ionicons name="wallet-outline" size={16} color="#ffffff" />
          </View>
          <Text style={styles.profileOptionText}>Blockchain Identity</Text>
          <Ionicons name="chevron-forward" size={16} color="#666666" />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.profileOption}>
          <View style={styles.profileOptionIcon}>
            <Ionicons name="map-outline" size={16} color="#ffffff" />
          </View>
          <Text style={styles.profileOptionText}>Offline Maps</Text>
          <Ionicons name="chevron-forward" size={16} color="#666666" />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.profileOption}>
          <View style={styles.profileOptionIcon}>
            <Ionicons name="notifications-outline" size={16} color="#ffffff" />
          </View>
          <Text style={styles.profileOptionText}>Notifications</Text>
          <Ionicons name="chevron-forward" size={16} color="#666666" />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.profileOption}>
          <View style={styles.profileOptionIcon}>
            <Ionicons name="help-circle-outline" size={16} color="#ffffff" />
          </View>
          <Text style={styles.profileOptionText}>Help & Support</Text>
          <Ionicons name="chevron-forward" size={16} color="#666666" />
        </TouchableOpacity>
        
        {/* Sign Out Option */}
        <TouchableOpacity 
          style={styles.profileOption}
          onPress={() => {
            Alert.alert(
              'Sign Out',
              'Are you sure you want to sign out?',
              [
                { text: 'Cancel', style: 'cancel' },
                { 
                  text: 'Sign Out', 
                  style: 'destructive',
                  onPress: async () => {
                    await signOut();
                    setCurrentScreen('onboarding');
                  }
                }
              ]
            );
          }}
        >
          <View style={styles.profileOptionIcon}>
            <Ionicons name="log-out-outline" size={16} color="#ff4444" />
          </View>
          <Text style={[styles.profileOptionText, { color: '#ff4444' }]}>Sign Out</Text>
          <Ionicons name="chevron-forward" size={16} color="#666666" />
        </TouchableOpacity>
      </View>

      {/* Test SOS */}
      <View style={styles.testSosCard}>
        <Text style={styles.testSosTitle}>Test Emergency Features</Text>
        <TouchableOpacity style={styles.testSosButton}>
          <Ionicons name="flash-outline" size={16} color="#ffffff" />
          <Text style={styles.testSosButtonText}>Test SOS Alert</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );

  // Navigation object for screens
  const navigation = {
    navigate: (screenName) => setCurrentScreen(screenName),
    goBack: () => {
      if (currentScreen === 'PersonalInformation' || currentScreen === 'EmergencyContacts') {
        setCurrentScreen('profile');
      } else if (currentScreen === 'profile') {
        setCurrentScreen('home');
      }
    }
  };

  const renderCurrentScreen = () => {
    if (!isSignedIn) {
      return currentScreen === 'onboarding' ? renderOnboarding() : renderAuth();
    }
    
    switch (currentScreen) {
      case 'home':
        return renderHome();
      case 'profile':
        return <ProfileScreen navigation={navigation} />;
      case 'PersonalInformation':
        return <PersonalInformationScreen navigation={navigation} />;
      case 'EmergencyContacts':
        return <EmergencyContactsScreen navigation={navigation} />;
      default:
        return renderHome();
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      {renderCurrentScreen()}
      
      {/* Bottom SOS Button - Only show on home screen when signed in */}
      {currentScreen === 'home' && isSignedIn && (
        <View style={styles.bottomSosContainer}>
          <TouchableOpacity style={styles.bottomSosButton} onPress={activateSOS}>
            <Ionicons name="warning" size={24} color="#ffffff" />
            <Text style={styles.bottomSosText}>EMERGENCY SOS</Text>
          </TouchableOpacity>
        </View>
      )}
      
      {/* Full-Screen Map Modal */}
      <Modal
        visible={showFullScreenMap}
        animationType="slide"
        presentationStyle="fullScreen"
        onRequestClose={() => setShowFullScreenMap(false)}
      >
        <View style={styles.fullScreenMapContainer}>
          {renderMapView(true)}
          <TouchableOpacity 
            style={styles.fullScreenCloseButton}
            onPress={() => setShowFullScreenMap(false)}
          >
            <Ionicons name="close" size={24} color="#ffffff" />
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
}

// Root App Component with ClerkProvider
export default function App() {
  const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;

  if (!publishableKey) {
    throw new Error(
      'Missing Publishable Key. Please set EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY in your .env'
    );
  }

  return (
    <ClerkProvider tokenCache={tokenCache} publishableKey={publishableKey}>
      <MainApp />
    </ClerkProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    paddingHorizontal: 16,
  },
  // Onboarding Styles
  skipButton: {
    position: 'absolute',
    top: 60,
    right: 20,
    zIndex: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#333333',
    borderRadius: 6,
  },
  skipText: {
    color: '#666666',
    fontSize: 14,
    fontWeight: '500',
  },
  slide: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  iconContainer: {
    flex: 0.4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: '#333333',
    backgroundColor: '#111111',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
    flex: 0.4,
    alignItems: 'center',
    paddingTop: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '400',
    color: '#888888',
    textAlign: 'center',
    marginBottom: 20,
  },
  description: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 20,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: '#ffffff',
  },
  inactiveDot: {
    backgroundColor: '#333333',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#333333',
    borderRadius: 6,
  },
  backText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 6,
  },
  nextButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 6,
  },
  nextText: {
    color: '#000000',
    fontSize: 14,
    fontWeight: '600',
    marginRight: 6,
  },
  // Home Screen Styles
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingBottom: 24,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111111',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#333333',
  },
  statusBadgeText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 6,
  },
  headerButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  headerButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#111111',
    borderWidth: 1,
    borderColor: '#333333',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#333333',
    borderRadius: 6,
    backgroundColor: '#111111',
  },
  backButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 4,
  },
  mapCard: {
    backgroundColor: '#111111',
    borderWidth: 1,
    borderColor: '#333333',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  mapHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  mapTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#ffffff',
    marginRight: 6,
  },
  statusLabel: {
    color: '#888888',
    fontSize: 12,
    fontWeight: '500',
  },
  mapContainer: {
    height: 200,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#000000',
    borderWidth: 1,
    borderColor: '#333333',
  },
  map: {
    flex: 1,
  },
  fullScreenMap: {
    flex: 1,
  },
  userMarker: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  userMarkerInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ffffff',
  },
  threatMarker: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  fullScreenButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(17, 17, 17, 0.8)',
    padding: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#333333',
  },
  fullScreenMapContainer: {
    flex: 1,
    backgroundColor: '#000000',
  },
  fullScreenCloseButton: {
    position: 'absolute',
    top: 60,
    right: 20,
    backgroundColor: 'rgba(17, 17, 17, 0.9)',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#333333',
    zIndex: 1000,
  },
  threatsCard: {
    backgroundColor: '#111111',
    borderWidth: 1,
    borderColor: '#333333',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  threatsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  threatsTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  threatCount: {
    backgroundColor: '#FF4444',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    minWidth: 24,
    alignItems: 'center',
  },
  threatCountText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  threatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#222222',
  },
  threatIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  threatContent: {
    flex: 1,
  },
  threatTitle: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 2,
  },
  threatLocation: {
    color: '#666666',
    fontSize: 12,
  },
  severityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  noThreatsContainer: {
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
  noThreatsText: {
    color: '#22c55e',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 12,
    textAlign: 'center',
  },
  noThreatsSubtext: {
    color: '#666666',
    fontSize: 14,
    marginTop: 4,
    textAlign: 'center',
  },
  loaderContainer: {
    position: 'relative',
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
  },
  spinnerOuter: {
    position: 'absolute',
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
  },
  spinnerRing: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: 'transparent',
    borderTopColor: '#22c55e',
    borderRightColor: '#22c55e',
  },
  loaderCenter: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#111111',
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: '#333333',
  },
  loadingText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
    textAlign: 'center',
  },
  loadingSubtext: {
    color: '#888888',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 4,
  },
  threatsScrollContainer: {
    maxHeight: 290,
    paddingHorizontal: 0,
    paddingBottom: 4,
  },
  sosButton: {
    backgroundColor: '#ff4444',
    padding: 16,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  sosContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sosText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 8,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 40,
  },
  quickActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111111',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#333333',
    flex: 1,
    marginHorizontal: 4,
    justifyContent: 'center',
  },
  quickActionText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '500',
    marginTop: 4,
  },
  floatingShareButton: {
    position: 'absolute',
    bottom: 100,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#111111',
    borderWidth: 2,
    borderColor: '#333333',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  bottomSosContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#000000',
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingBottom: 32,
    borderTopWidth: 1,
    borderTopColor: '#333333',
  },
  bottomSosButton: {
    backgroundColor: '#FF4444',
    paddingVertical: 16,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FF6666',
  },
  bottomSosText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 8,
  },
  profileCard: {
    backgroundColor: '#111111',
    borderWidth: 1,
    borderColor: '#333333',
    borderRadius: 12,
    padding: 24,
    marginBottom: 24,
    alignItems: 'center',
  },
  profileAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#222222',
    borderWidth: 2,
    borderColor: '#333333',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  profileName: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 4,
  },
  profileEmail: {
    color: '#666666',
    fontSize: 14,
    marginBottom: 12,
  },
  profileBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a472a',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#22c55e',
  },
  profileBadgeText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 4,
  },
  profileOptions: {
    backgroundColor: '#111111',
    borderWidth: 1,
    borderColor: '#333333',
    borderRadius: 12,
    marginBottom: 24,
  },
  profileOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#222222',
  },
  profileOptionIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#222222',
    borderWidth: 1,
    borderColor: '#333333',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  profileOptionText: {
    flex: 1,
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
  },
  testSosCard: {
    backgroundColor: '#111111',
    borderWidth: 1,
    borderColor: '#333333',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  testSosTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  testSosButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#222222',
    borderWidth: 1,
    borderColor: '#333333',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  testSosButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 8,
  },
  // Auth Screen Styles - shadcn/Vercel inspired
  authHeader: {
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 32,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  authBackButton: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#0a0a0a',
    borderWidth: 1,
    borderColor: '#27272a',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  authHeaderContent: {
    flex: 1,
  },
  authHeaderTitle: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: '600',
    lineHeight: 32,
    marginBottom: 4,
  },
  authHeaderSubtitle: {
    color: '#a1a1aa',
    fontSize: 16,
    lineHeight: 24,
  },
  authScrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  authContainer: {
    maxWidth: 400,
    alignSelf: 'center',
    width: '100%',
  },
  authLogoContainer: {
    alignItems: 'center',
    marginBottom: 48,
  },
  authLogo: {
    width: 64,
    height: 64,
    borderRadius: 12,
    backgroundColor: '#0a0a0a',
    borderWidth: 1,
    borderColor: '#27272a',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  authBrandText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  authCard: {
    backgroundColor: '#0a0a0a',
    borderWidth: 1,
    borderColor: '#27272a',
    borderRadius: 12,
    padding: 24,
    marginBottom: 32,
  },
  authPrimaryButton: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  authPrimaryButtonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 8,
  },
  authSecondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#27272a',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  authSecondaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 8,
  },
  authDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
  },
  authDividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#27272a',
  },
  authDividerText: {
    color: '#71717a',
    fontSize: 14,
    paddingHorizontal: 16,
  },
  authGuestButton: {
    backgroundColor: 'transparent',
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  authGuestButtonText: {
    color: '#a1a1aa',
    fontSize: 14,
    marginLeft: 8,
  },
  authFeaturesList: {
    backgroundColor: '#0a0a0a',
    borderWidth: 1,
    borderColor: '#27272a',
    borderRadius: 12,
    padding: 20,
  },
  authFeaturesTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 16,
  },
  authFeature: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  authFeatureIcon: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  authFeatureText: {
    color: '#a1a1aa',
    fontSize: 14,
    lineHeight: 20,
  },
});
