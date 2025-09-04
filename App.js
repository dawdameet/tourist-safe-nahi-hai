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
      setCurrentScreen('home');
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
        onPress={() => setCurrentScreen('home')}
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
        <TouchableOpacity style={styles.profileButton}>
          <Ionicons name="person-outline" size={16} color="#ffffff" />
        </TouchableOpacity>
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

      {/* Safety Status */}
      <View style={styles.safetyCard}>
        <View style={styles.safetyHeader}>
          <Text style={styles.safetyTitle}>Safety Status</Text>
        </View>
        <View style={styles.safetyContent}>
          <View style={styles.safetyIcon}>
            <Ionicons name="checkmark-circle-outline" size={24} color="#ffffff" />
          </View>
          <View>
            <Text style={styles.safetyStatus}>All Clear</Text>
            <Text style={styles.safetySubtext}>No threats detected in your area</Text>
          </View>
        </View>
      </View>

      {/* SOS Button */}
      <TouchableOpacity style={styles.sosButton} onPress={activateSOS}>
        <View style={styles.sosContent}>
          <Ionicons name="warning-outline" size={20} color="#ffffff" />
          <Text style={styles.sosText}>Emergency SOS</Text>
        </View>
      </TouchableOpacity>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.quickActionButton}>
          <Ionicons name="call-outline" size={16} color="#ffffff" />
          <Text style={styles.quickActionText}>Call</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quickActionButton}>
          <Ionicons name="location-outline" size={16} color="#ffffff" />
          <Text style={styles.quickActionText}>Share</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quickActionButton}>
          <Ionicons name="settings-outline" size={16} color="#ffffff" />
          <Text style={styles.quickActionText}>Settings</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      {currentScreen === 'onboarding' ? renderOnboarding() : renderHome()}
      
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
  profileButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#111111',
    borderWidth: 1,
    borderColor: '#333333',
    justifyContent: 'center',
    alignItems: 'center',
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
  safetyCard: {
    backgroundColor: '#111111',
    borderWidth: 1,
    borderColor: '#333333',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  safetyHeader: {
    marginBottom: 16,
  },
  safetyTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  safetyContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  safetyIcon: {
    marginRight: 12,
  },
  safetyStatus: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
  },
  safetySubtext: {
    color: '#888888',
    fontSize: 12,
    fontWeight: '400',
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
    marginLeft: 6,
  },
});
