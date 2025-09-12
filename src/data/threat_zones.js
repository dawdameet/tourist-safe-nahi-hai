// Threat zones data for the tourism safety app
// Each zone represents a dangerous area with coordinates, severity, and description

export const threatZones = [
  {
    id: 1,
    name: "High Crime Area - Downtown",
    type: "crime",
    severity: "high",
    coordinates: {
      latitude: 28.6139, // Delhi coordinates as example
      longitude: 77.2090,
    },
    radius: 300,
    description: "Frequent pickpocketing and theft reports",
    color: "#ef4444", // Red for high severity
    strokeColor: "rgba(239, 68, 68, 0.8)",
    fillColor: "rgba(239, 68, 68, 0.2)",
    lastUpdated: "2025-01-12T10:30:00Z",
    reportCount: 15
  },
  {
    id: 2,
    name: "Traffic Accident Zone",
    type: "traffic",
    severity: "medium",
    coordinates: {
      latitude: 28.6129,
      longitude: 77.2295,
    },
    radius: 200,
    description: "Heavy traffic and accident-prone intersection",
    color: "#f59e0b", // Orange for medium severity
    strokeColor: "rgba(245, 158, 11, 0.8)",
    fillColor: "rgba(245, 158, 11, 0.2)",
    lastUpdated: "2025-01-12T09:15:00Z",
    reportCount: 8
  },
  {
    id: 3,
    name: "Flood Risk Area",
    type: "weather",
    severity: "high",
    coordinates: {
      latitude: 28.6169,
      longitude: 77.2025,
    },
    radius: 500,
    description: "Prone to flooding during monsoon season",
    color: "#3b82f6", // Blue for weather-related
    strokeColor: "rgba(59, 130, 246, 0.8)",
    fillColor: "rgba(59, 130, 246, 0.2)",
    lastUpdated: "2025-01-12T08:00:00Z",
    reportCount: 12
  },
  {
    id: 4,
    name: "Tourist Scam Hotspot",
    type: "scam",
    severity: "medium",
    coordinates: {
      latitude: 28.6289,
      longitude: 77.2065,
    },
    radius: 250,
    description: "Common area for tourist-targeted scams",
    color: "#f59e0b",
    strokeColor: "rgba(245, 158, 11, 0.8)",
    fillColor: "rgba(245, 158, 11, 0.2)",
    lastUpdated: "2025-01-12T11:45:00Z",
    reportCount: 6
  },
  {
    id: 5,
    name: "Construction Hazard",
    type: "construction",
    severity: "low",
    coordinates: {
      latitude: 28.6049,
      longitude: 77.2195,
    },
    radius: 150,
    description: "Active construction site with safety concerns",
    color: "#eab308", // Yellow for low severity
    strokeColor: "rgba(234, 179, 8, 0.8)",
    fillColor: "rgba(234, 179, 8, 0.2)",
    lastUpdated: "2025-01-12T07:30:00Z",
    reportCount: 3
  },
  {
    id: 6,
    name: "Political Rally Zone",
    type: "crowd",
    severity: "high",
    coordinates: {
      latitude: 28.6219,
      longitude: 77.2155,
    },
    radius: 400,
    description: "Large crowd gatherings and potential unrest",
    color: "#ef4444",
    strokeColor: "rgba(239, 68, 68, 0.8)",
    fillColor: "rgba(239, 68, 68, 0.2)",
    lastUpdated: "2025-01-12T12:00:00Z",
    reportCount: 20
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
