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


  const slides = [
    {
      id: 1,
      title: 'Your Safety Guardian',
      subtitle: 'Always watching over you',
      description: 'A quiet companion that provides peace of mind while you explore the world.',
      icon: 'shield-checkmark',
    },
    {
      id: 2,
      title: 'Smart Protection',
      subtitle: 'AI-powered safety alerts',
      description: 'Advanced detection systems monitor your surroundings and alert you to potential risks.',
      icon: 'eye',
    },
    {
      id: 3,
      title: 'Emergency Ready',
      subtitle: 'Help at your fingertips',
      description: 'One-tap SOS system connects you instantly to emergency services and your contacts.',
      icon: 'medical',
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

  const renderOnboarding = () => {
    const slide = slides[currentSlide];
    return (
      <View style={styles.container}>
        <TouchableOpacity style={styles.skipButton} onPress={() => setCurrentScreen('home')}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>

        <View style={styles.slide}>
          <View style={styles.iconContainer}>
            <View style={styles.iconCircle}>
              <Ionicons name={slide.icon} size={80} color="#ffffff" />
            </View>
          </View>
          
          <View style={styles.textContainer}>
            <Text style={styles.title}>{slide.title}</Text>
            <Text style={styles.subtitle}>
              {slide.subtitle}
            </Text>
            <Text style={styles.description}>{slide.description}</Text>
          </View>
        </View>

        <View style={styles.pagination}>
          {slides.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                currentSlide === index ? styles.activeDot : styles.inactiveDot,
              ]}
            />
          ))}
        </View>

        <View style={styles.buttonContainer}>
          {currentSlide > 0 && (
            <TouchableOpacity style={styles.backButton} onPress={prevSlide}>
              <Ionicons name="chevron-back" size={20} color="#ffffff" />
              <Text style={styles.backText}>Back</Text>
            </TouchableOpacity>
          )}
          
          <TouchableOpacity style={styles.nextButton} onPress={nextSlide}>
            <Text style={styles.nextText}>
              {currentSlide === slides.length - 1 ? 'Get Started' : 'Next'}
            </Text>
            <Ionicons name="chevron-forward" size={20} color="#000000" />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const renderHome = () => {
    return (
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.statusBadge}>
            <Ionicons name="shield-checkmark" size={16} color="#ffffff" />
            <Text style={styles.statusBadgeText}>Protected</Text>
          </View>
          <TouchableOpacity style={styles.profileButton}>
            <Ionicons name="person" size={20} color="#ffffff" />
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
            <MapView
              style={styles.map}
              initialRegion={{
                latitude: 37.78825,
                longitude: -122.4324,
                latitudeDelta: 0.0922,
                longitudeDelta: 0.0421,
              }}
              mapType="standard"
              showsUserLocation={false}
              showsMyLocationButton={false}
              showsCompass={true}
              showsScale={true}
              showsBuildings={true}
              showsTraffic={true}
              showsIndoors={true}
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
                strokeWidth={1}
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
                strokeWidth={1}
              />
            </MapView>
          </View>
        </View>

        {/* Safety Status Card */}
        <View style={styles.safetyCard}>
          <View style={styles.safetyHeader}>
            <Text style={styles.safetyTitle}>Safety Status</Text>
          </View>
          <View style={styles.safetyContent}>
            <View style={styles.safetyIcon}>
              <Ionicons name="shield-checkmark-outline" size={32} color="#ffffff" />
            </View>
            <Text style={styles.safetyStatus}>All Clear</Text>
            <Text style={styles.safetySubtext}>No threats detected in your area</Text>
          </View>
        </View>

        {/* SOS Button */}
        <TouchableOpacity style={styles.sosButton} onPress={activateSOS}>
          <View style={styles.sosContent}>
            <Ionicons name="medical-outline" size={24} color="#ffffff" />
            <Text style={styles.sosText}>Emergency SOS</Text>
          </View>
        </TouchableOpacity>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.quickActionButton}>
            <Ionicons name="call-outline" size={20} color="#ffffff" />
            <Text style={styles.quickActionText}>Call</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionButton}>
            <Ionicons name="location-outline" size={20} color="#ffffff" />
            <Text style={styles.quickActionText}>Share</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionButton}>
            <Ionicons name="help-circle-outline" size={20} color="#ffffff" />
            <Text style={styles.quickActionText}>Help</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      {currentScreen === 'onboarding' ? renderOnboarding() : renderHome()}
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
  safetyCard: {
    backgroundColor: '#111111',
    borderWidth: 1,
    borderColor: '#333333',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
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
    alignItems: 'center',
    paddingVertical: 16,
  },
  safetyIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#000000',
    borderWidth: 2,
    borderColor: '#333333',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  safetyStatus: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  safetySubtext: {
    color: '#666666',
    fontSize: 14,
    textAlign: 'center',
  },
  sosButton: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginBottom: 24,
    borderWidth: 2,
    borderColor: '#333333',
  },
  sosContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  sosText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 40,
  },
  quickActionButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    marginHorizontal: 4,
    backgroundColor: '#111111',
    borderWidth: 1,
    borderColor: '#333333',
    borderRadius: 8,
  },
  quickActionText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '500',
    marginTop: 4,
  },
});
