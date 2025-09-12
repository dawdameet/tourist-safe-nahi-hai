// Threat zones data for the tourism safety app
// Each zone represents a dangerous area with coordinates, severity, and description

export const threatZones = [
  // Original threats
  {
    id: 1,
    name: 'High Crime Area - Central Market',
    type: 'crime',
    severity: 'high',
    coordinates: {
      latitude: 19.0760,
      longitude: 72.8777
    },
    radius: 500,
    description: 'Frequent pickpocketing and theft reports',
    color: '#FF4444',
    reportCount: 23,
    lastUpdated: new Date('2024-01-15T10:30:00Z')
  },
  {
    id: 2,
    name: 'Traffic Congestion Zone',
    type: 'traffic',
    severity: 'medium',
    coordinates: {
      latitude: 19.0896,
      longitude: 72.8656
    },
    radius: 800,
    description: 'Heavy traffic during peak hours',
    color: '#FFA500',
    reportCount: 15,
    lastUpdated: new Date('2024-01-15T08:45:00Z')
  },
  {
    id: 3,
    name: 'Weather Alert Zone',
    type: 'weather',
    severity: 'high',
    coordinates: {
      latitude: 19.0825,
      longitude: 72.8811
    },
    radius: 1200,
    description: 'Storm warning in effect',
    color: '#FF4444',
    reportCount: 8,
    lastUpdated: new Date('2024-01-15T12:00:00Z')
  },
  {
    id: 4,
    name: 'Tourist Scam Hotspot',
    type: 'scam',
    severity: 'medium',
    coordinates: {
      latitude: 19.0728,
      longitude: 72.8826
    },
    radius: 300,
    description: 'Fake tour guides and overcharging reported',
    color: '#FFA500',
    reportCount: 12,
    lastUpdated: new Date('2024-01-15T09:15:00Z')
  },
  {
    id: 5,
    name: 'Construction Zone',
    type: 'construction',
    severity: 'low',
    coordinates: {
      latitude: 19.0856,
      longitude: 72.8742
    },
    radius: 200,
    description: 'Road construction causing delays',
    color: '#FFD700',
    reportCount: 5,
    lastUpdated: new Date('2024-01-15T07:30:00Z')
  },
  {
    id: 6,
    name: 'Crowded Festival Area',
    type: 'crowd',
    severity: 'low',
    coordinates: {
      latitude: 19.0795,
      longitude: 72.8785
    },
    radius: 600,
    description: 'Large crowds due to local festival',
    color: '#87CEEB',
    reportCount: 18,
    lastUpdated: new Date('2024-01-15T11:20:00Z')
  },
  
  // 5 new threats at exact location: 19°06'49.8"N 72°50'31.1"E (19.113833, 72.841972)
  {
    id: 7,
    name: 'Armed Robbery Alert',
    type: 'crime',
    severity: 'high',
    coordinates: {
      latitude: 19.113833,
      longitude: 72.841972
    },
    radius: 150,
    description: 'Multiple armed robbery incidents reported',
    color: '#FF4444',
    reportCount: 7,
    lastUpdated: new Date('2024-01-15T13:15:00Z')
  },
  {
    id: 8,
    name: 'Vehicle Breakdown Zone',
    type: 'traffic',
    severity: 'medium',
    coordinates: {
      latitude: 19.113850,
      longitude: 72.841980
    },
    radius: 100,
    description: 'Frequent vehicle breakdowns blocking traffic',
    color: '#FFA500',
    reportCount: 11,
    lastUpdated: new Date('2024-01-15T12:45:00Z')
  },
  {
    id: 9,
    name: 'Flash Flood Risk',
    type: 'weather',
    severity: 'high',
    coordinates: {
      latitude: 19.113820,
      longitude: 72.841965
    },
    radius: 300,
    description: 'Area prone to sudden flooding during monsoon',
    color: '#FF4444',
    reportCount: 14,
    lastUpdated: new Date('2024-01-15T11:30:00Z')
  },
  {
    id: 10,
    name: 'ATM Skimming Alert',
    type: 'scam',
    severity: 'high',
    coordinates: {
      latitude: 19.113840,
      longitude: 72.841955
    },
    radius: 50,
    description: 'ATM card skimming devices detected',
    color: '#FF4444',
    reportCount: 9,
    lastUpdated: new Date('2024-01-15T14:00:00Z')
  },
  {
    id: 11,
    name: 'Unsafe Building Zone',
    type: 'construction',
    severity: 'high',
    coordinates: {
      latitude: 19.113825,
      longitude: 72.841985
    },
    radius: 80,
    description: 'Unstable building structure - falling debris risk',
    color: '#FF4444',
    reportCount: 6,
    lastUpdated: new Date('2024-01-15T10:00:00Z')
  }
];

// Function to get threat zones by severity
export const getThreatZonesBySeverity = (severity) => {
  return threatZones.filter(zone => zone.severity === severity);
};

// Function to get threat zones by type
export const getThreatZonesByType = (type) => {
  return threatZones.filter(zone => zone.type === type);
};

// Function to get threat zones within a certain distance from user location
export const getNearbyThreatZones = (userLat, userLng, maxDistance = 5000) => {
  return threatZones.filter(zone => {
    const distance = calculateDistance(
      userLat, 
      userLng, 
      zone.coordinates.latitude, 
      zone.coordinates.longitude
    );
    return distance <= maxDistance;
  });
};

// Helper function to calculate distance between two coordinates (Haversine formula)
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
