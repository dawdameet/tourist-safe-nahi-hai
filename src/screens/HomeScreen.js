import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Alert,
  Animated,
  PanResponder,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import MapView, { Marker, Circle } from 'react-native-maps';
import * as Location from 'expo-location';
import * as Haptics from 'expo-haptics';
import { GridBackground } from '../components/UIComponents';

const { width, height } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const [location, setLocation] = useState(null);
  const [safetyStatus, setSafetyStatus] = useState('safe'); // safe, caution, danger
  const [isOffline, setIsOffline] = useState(false);
  const [sosPressed, setSosPressed] = useState(false);
  const mapRef = useRef(null);
  const sosAnimation = useRef(new Animated.Value(0)).current;
  const sosScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    getCurrentLocation();
    // Simulate safety status updates
    const interval = setInterval(() => {
      // This would normally come from your safety monitoring system
      const statuses = ['safe', 'safe', 'safe', 'caution', 'safe'];
      const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
      setSafetyStatus(randomStatus);
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const getCurrentLocation = async () => {
    try {
      const { status } = await Location.getForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Location permission is required for safety features.');
        return;
      }

      const currentLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      setLocation({
        latitude: currentLocation.coords.latitude,
        longitude: currentLocation.coords.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
    } catch (error) {
      console.error('Error getting location:', error);
      setIsOffline(true);
    }
  };

  const getStatusColor = () => {
    switch (safetyStatus) {
      case 'safe': return '#4CAF50';
      case 'caution': return '#FF9800';
      case 'danger': return '#F44336';
      default: return '#4CAF50';
    }
  };

  const getStatusText = () => {
    switch (safetyStatus) {
      case 'safe': return 'Protected';
      case 'caution': return 'Stay Alert';
      case 'danger': return 'High Risk Area';
      default: return 'Protected';
    }
  };

  const getStatusIcon = () => {
    switch (safetyStatus) {
      case 'safe': return 'shield-checkmark';
      case 'caution': return 'warning';
      case 'danger': return 'alert-circle';
      default: return 'shield-checkmark';
    }
  };

  const handleSOSLongPress = () => {
    setSosPressed(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    
    // Start animation
    Animated.parallel([
      Animated.timing(sosAnimation, {
        toValue: 1,
        duration: 3000,
        useNativeDriver: false,
      }),
      Animated.sequence([
        Animated.timing(sosScale, {
          toValue: 1.2,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(sosScale, {
          toValue: 1,
          duration: 150,
          useNativeDriver: true,
        }),
      ]),
    ]).start(({ finished }) => {
      if (finished && sosPressed) {
        // Navigate to SOS screen
        navigation.navigate('SOS');
      }
    });
  };

  const handleSOSRelease = () => {
    setSosPressed(false);
    sosAnimation.setValue(0);
    sosScale.setValue(1);
  };

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => false,
    onPanResponderGrant: handleSOSLongPress,
    onPanResponderRelease: handleSOSRelease,
  });

  // const mapStyle = [
  //   {
  //     "elementType": "geometry",
  //     "stylers": [{ "color": "#212121" }]
  //   },
  //   {
  //     "elementType": "labels.icon",
  //     "stylers": [{ "visibility": "on" }]
  //   },
  //   {
  //     "elementType": "labels.text.fill",
  //     "stylers": [{ "color": "#757575" }]
  //   },
  //   {
  //     "elementType": "labels.text.stroke",
  //     "stylers": [{ "color": "#212121" }]
  //   },
  //   {
  //     "featureType": "administrative",
  //     "elementType": "geometry",
  //     "stylers": [{ "color": "#757575" }]
  //   },
  //   {
  //     "featureType": "road",
  //     "elementType": "geometry.fill",
  //     "stylers": [{ "color": "#2c2c2c" }]
  //   },
  //   {
  //     "featureType": "water",
  //     "elementType": "geometry",
  //     "stylers": [{ "color": "#000000" }]
  //   }
  // ];
  const mapStyle = [
    {
      "featureType": "all",
      "elementType": "geometry",
      "stylers": [
        { "color": "#212121" }
      ]
    },
    {
      "featureType": "all",
      "elementType": "labels.text.fill",
      "stylers": [
        { "color": "#ffffff" }
      ]
    },
    {
      "featureType": "all",
      "elementType": "labels.text.stroke",
      "stylers": [
        { "color": "#000000" },
        { "lightness": 16 }
      ]
    },
    {
      "featureType": "road",
      "elementType": "geometry",
      "stylers": [
        { "color": "#2c2c2c" }
      ]
    },
    {
      "featureType": "road.highway",
      "elementType": "geometry",
      "stylers": [
        { "color": "#2c2c2c" }
      ]
    },
    {
      "featureType": "road.arterial",
      "elementType": "geometry",
      "stylers": [
        { "color": "#2c2c2c" }
      ]
    },
    {
      "featureType": "road.local",
      "elementType": "geometry",
      "stylers": [
        { "color": "#2c2c2c" }
      ]
    },
    {
      "featureType": "poi",
      "elementType": "geometry",
      "stylers": [
        { "color": "#2c2c2c" }
      ]
    },
    {
      "featureType": "poi",
      "elementType": "labels",
      "stylers": [
        { "visibility": "on" },
        { "color": "#ffffff" }
      ]
    },
    {
      "featureType": "water",
      "elementType": "geometry",
      "stylers": [
        { "color": "#0f1113" }
      ]
    },
    {
      "featureType": "water",
      "elementType": "labels",
      "stylers": [
        { "visibility": "on" },
        { "color": "#ffffff" }
      ]
    },
    {
      "featureType": "administrative",
      "elementType": "geometry",
      "stylers": [
        { "color": "#212121" }
      ]
    }
  ];
  

  return (
    <GridBackground style={styles.container}>
      {/* Status Bar */}
      <View style={[styles.statusBar, { backgroundColor: getStatusColor() }]}>
        <View style={styles.statusContent}>
          <Ionicons name={getStatusIcon()} size={20} color="#ffffff" />
          <Text style={styles.statusText}>{getStatusText()}</Text>
          {isOffline && (
            <View style={styles.offlineIndicator}>
              <Ionicons name="wifi-off" size={16} color="#ffffff" />
              <Text style={styles.offlineText}>Offline Mode</Text>
            </View>
          )}
        </View>
        <TouchableOpacity
          style={styles.profileButton}
          onPress={() => navigation.navigate('Profile')}
        >
          <Ionicons name="person-circle" size={28} color="#ffffff" />
        </TouchableOpacity>
      </View>

      {/* Map Section */}
      <View style={styles.mapContainer}>
        {location ? (
            <MapView
              ref={mapRef}
              style={styles.map}
              initialRegion={location}
              customMapStyle={mapStyle}
              showsUserLocation={true}
              showsMyLocationButton={false}
              showsCompass={false}
              toolbarEnabled={false}
            >
            {/* Safety Zone Circle */}
            <Circle
              center={location}
              radius={500}
              strokeColor={getStatusColor()}
              fillColor={`${getStatusColor()}20`}
              strokeWidth={2}
            />
            
            {/* Mock danger zones */}
            <Circle
              center={{
                latitude: location.latitude + 0.005,
                longitude: location.longitude + 0.005,
              }}
              radius={200}
              strokeColor="#F44336"
              fillColor="#F4433620"
              strokeWidth={2}
            />
          </MapView>
        ) : (
          <View style={styles.mapPlaceholder}>
            <Ionicons name="location-off" size={48} color="#666666" />
            <Text style={styles.mapPlaceholderText}>
              {isOffline ? 'Offline Mode Active' : 'Loading map...'}
            </Text>
          </View>
        )}
      </View>

      {/* Safety Ring */}
      <View style={styles.safetyRingContainer}>
        <View style={[styles.safetyRing, { borderColor: getStatusColor() }]}>
          <View style={[styles.safetyRingInner, { backgroundColor: getStatusColor() }]}>
            <Ionicons name={getStatusIcon()} size={32} color="#ffffff" />
          </View>
        </View>
        <Text style={styles.safetyRingText}>Safety Status</Text>
      </View>

      {/* SOS Button */}
      <Animated.View
        style={[
          styles.sosContainer,
          {
            transform: [{ scale: sosScale }],
          },
        ]}
        {...panResponder.panHandlers}
      >
        <TouchableOpacity
          style={styles.sosButton}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={['#FF4444', '#CC0000']}
            style={styles.sosGradient}
          >
            <Ionicons name="medical" size={32} color="#ffffff" />
            <Text style={styles.sosText}>SOS</Text>
          </LinearGradient>
        </TouchableOpacity>
        
        {/* SOS Progress Ring */}
        {sosPressed && (
          <Animated.View
            style={[
              styles.sosProgressRing,
              {
                borderColor: sosAnimation.interpolate({
                  inputRange: [0, 1],
                  outputRange: ['transparent', '#FF4444'],
                }),
              },
            ]}
          />
        )}
      </Animated.View>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.quickActionButton}>
          <Ionicons name="call" size={20} color="#4CAF50" />
          <Text style={styles.quickActionText}>Call</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quickActionButton}>
          <Ionicons name="location" size={20} color="#2196F3" />
          <Text style={styles.quickActionText}>Share</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quickActionButton}>
          <Ionicons name="chatbubble" size={20} color="#FF9800" />
          <Text style={styles.quickActionText}>Help</Text>
        </TouchableOpacity>
      </View>

      {/* Hold to Activate Hint */}
      <View style={styles.hintContainer}>
        <Text style={styles.hintText}>Hold SOS for 3 seconds to activate</Text>
      </View>
    </GridBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  statusBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 12,
  },
  statusContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  offlineIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 16,
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  offlineText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 4,
  },
  profileButton: {
    padding: 4,
  },
  mapContainer: {
    flex: 0.7,
    margin: 12,
    borderRadius: 20,
    overflow: 'hidden',
  },
  map: {
    flex: 1,
  },
  mapPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
  },
  mapPlaceholderText: {
    color: '#666666',
    fontSize: 16,
    marginTop: 12,
  },
  safetyRingContainer: {
    alignItems: 'center',
    marginVertical: 12,
  },
  safetyRing: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  safetyRingInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  safetyRingText: {
    color: '#cccccc',
    fontSize: 12,
    fontWeight: '500',
  },
  sosContainer: {
    position: 'absolute',
    bottom: 120,
    right: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sosButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    shadowColor: '#FF4444',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 12,
  },
  sosGradient: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sosText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 2,
  },
  sosProgressRing: {
    position: 'absolute',
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 3,
    borderStyle: 'dashed',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  quickActionButton: {
    alignItems: 'center',
    padding: 12,
  },
  quickActionText: {
    color: '#cccccc',
    fontSize: 12,
    marginTop: 4,
  },
  hintContainer: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  hintText: {
    color: '#666666',
    fontSize: 12,
    fontStyle: 'italic',
  },
});

export default HomeScreen;
