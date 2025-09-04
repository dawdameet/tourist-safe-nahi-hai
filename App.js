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
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import MapView, { Marker, Circle } from 'react-native-maps';
import { GridBackground } from './src/components/UIComponents';

const { width, height } = Dimensions.get('window');

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('onboarding');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [userProfile, setUserProfile] = useState({
    name: '',
    emergencyContact: '',
    hasWallet: false,
  });
  const [showFullScreenMap, setShowFullScreenMap] = useState(false);

  // Mock threat data
  const mockThreats = [
    {
      id: 1,
      type: 'crime',
      severity: 'medium',
      title: 'Pickpocketing Reports',
      location: '0.2 km away',
      time: '2 hours ago',
      icon: 'warning-outline',
      color: '#FFA500'
    },
    {
      id: 2,
      type: 'traffic',
      severity: 'low',
      title: 'Heavy Traffic',
      location: '0.5 km away',
      time: '15 minutes ago',
      icon: 'car-outline',
      color: '#FFD700'
    },
    {
      id: 3,
      type: 'weather',
      severity: 'high',
      title: 'Storm Warning',
      location: 'Your area',
      time: 'Just now',
      icon: 'thunderstorm-outline',
      color: '#FF4444'
    }
  ];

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

  const mapRegion = {
    latitude: 37.78825,
    longitude: -122.4324,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  };

  const renderMapView = (isFullScreen = false) => (
    <MapView
      style={isFullScreen ? styles.fullScreenMap : styles.map}
      initialRegion={mapRegion}
      mapType="standard"
      showsUserLocation={false}
      showsMyLocationButton={false}
      showsCompass={isFullScreen}
      showsScale={isFullScreen}
      showsBuildings={true}
      showsTraffic={false}
      showsIndoors={false}
      showsPointsOfInterest={true}
      toolbarEnabled={false}
    >
      {/* User location marker */}
      <Marker
        coordinate={{
          latitude: 37.78825,
          longitude: -122.4324,
        }}
        title="Your Location"
        description="You are here"
      >
        <View style={styles.userMarker}>
          <View style={styles.userMarkerInner} />
        </View>
      </Marker>
      
      {/* Safety radius circle */}
      <Circle
        center={{
          latitude: 37.78825,
          longitude: -122.4324,
        }}
        radius={500}
        strokeColor="rgba(255, 255, 255, 0.5)"
        fillColor="rgba(255, 255, 255, 0.1)"
        strokeWidth={2}
      />
      
      {/* Example danger zone */}
      <Circle
        center={{
          latitude: 37.79025,
          longitude: -122.4304,
        }}
        radius={200}
        strokeColor="rgba(255, 68, 68, 0.8)"
        fillColor="rgba(255, 68, 68, 0.2)"
        strokeWidth={2}
      />
    </MapView>
  );

  const activateSOS = () => {
    Alert.alert(
      'SOS ACTIVATED',
      'Emergency services have been notified. Your emergency contacts have been alerted with your location.',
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
            <View style={styles.statusDot} />
            <Text style={styles.statusLabel}>Active</Text>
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
            <Text style={styles.threatCountText}>{mockThreats.length}</Text>
          </View>
        </View>
        {mockThreats.map((threat) => (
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
        ))}
      </View>


    </ScrollView>
  );

  const renderAuth = () => (
    <GridBackground style={styles.container}>
      {/* Header */}
      <View style={styles.authHeader}>
        <TouchableOpacity 
          style={styles.authBackButton}
          onPress={() => setCurrentScreen('onboarding')}
        >
          <Ionicons name="chevron-back" size={20} color="#a1a1aa" />
        </TouchableOpacity>
        <View style={styles.authHeaderContent}>
          <Text style={styles.authHeaderTitle}>Welcome back</Text>
          <Text style={styles.authHeaderSubtitle}>Sign in to your account</Text>
        </View>
      </View>

      {/* Auth Content */}
      <ScrollView contentContainerStyle={styles.authScrollContent}>
        <View style={styles.authContainer}>
          {/* Logo/Icon */}
          <View style={styles.authLogoContainer}>
            <View style={styles.authLogo}>
              <Ionicons name="shield-checkmark-outline" size={32} color="#ffffff" />
            </View>
            <Text style={styles.authBrandText}>Tourist Safety</Text>
          </View>

          {/* Auth Card */}
          <View style={styles.authCard}>
            {/* Login Button */}
            <TouchableOpacity 
              style={styles.authPrimaryButton}
              onPress={() => setCurrentScreen('home')}
            >
              <Ionicons name="log-in-outline" size={18} color="#000000" />
              <Text style={styles.authPrimaryButtonText}>Sign in</Text>
            </TouchableOpacity>
            
            {/* Register Button */}
            <TouchableOpacity 
              style={styles.authSecondaryButton}
              onPress={() => setCurrentScreen('home')}
            >
              <Ionicons name="person-add-outline" size={18} color="#ffffff" />
              <Text style={styles.authSecondaryButtonText}>Create account</Text>
            </TouchableOpacity>
            
            {/* Divider */}
            <View style={styles.authDivider}>
              <View style={styles.authDividerLine} />
              <Text style={styles.authDividerText}>or</Text>
              <View style={styles.authDividerLine} />
            </View>
            
            {/* Guest Access */}
            <TouchableOpacity 
              style={styles.authGuestButton}
              onPress={() => setCurrentScreen('home')}
            >
              <Ionicons name="eye-outline" size={18} color="#a1a1aa" />
              <Text style={styles.authGuestButtonText}>Continue as guest</Text>
            </TouchableOpacity>
          </View>
          
          {/* Features */}
          <View style={styles.authFeaturesList}>
            <Text style={styles.authFeaturesTitle}>What you get</Text>
            <View style={styles.authFeature}>
              <View style={styles.authFeatureIcon}>
                <Ionicons name="location-outline" size={16} color="#a1a1aa" />
              </View>
              <Text style={styles.authFeatureText}>Real-time location tracking</Text>
            </View>
            <View style={styles.authFeature}>
              <View style={styles.authFeatureIcon}>
                <Ionicons name="flash-outline" size={16} color="#a1a1aa" />
              </View>
              <Text style={styles.authFeatureText}>Instant emergency alerts</Text>
            </View>
            <View style={styles.authFeature}>
              <View style={styles.authFeatureIcon}>
                <Ionicons name="shield-outline" size={16} color="#a1a1aa" />
              </View>
              <Text style={styles.authFeatureText}>Blockchain-secured identity</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </GridBackground>
  );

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
        <Text style={styles.profileName}>Tourist User</Text>
        <Text style={styles.profileEmail}>tourist@example.com</Text>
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

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      {currentScreen === 'onboarding' ? renderOnboarding() : 
       currentScreen === 'auth' ? renderAuth() :
       currentScreen === 'profile' ? renderProfile() : renderHome()}
      
      {/* Bottom SOS Button - Only show on home screen */}
      {currentScreen === 'home' && (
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
    padding: 16,
    marginBottom: 16,
  },
  threatsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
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
