import React, { useState, useEffect } from 'react';
import { StyleSheet, View, ActivityIndicator, Text, TouchableOpacity } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { initializeApp } from 'firebase/app';
import { getDatabase, ref, onValue } from 'firebase/database';
import { FontAwesome } from '@expo/vector-icons';
import { router } from 'expo-router';

// ====== TIPE DATA ======
type MarkerData = {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
};

type FirebasePoint = {
  name: string;
  coordinates: string; // format: "lat,lon"
};

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDNX4xcax2GbTn0o91lMgxw2rUSt2zqwLM",
  authDomain: "reactnative-2025-4ce9e.firebaseapp.com",
  databaseURL: "https://reactnative-2025-4ce9e-default-rtdb.firebaseio.com",
  projectId: "reactnative-2025-4ce9e",
  storageBucket: "reactnative-2025-4ce9e.firebasestorage.app",
  messagingSenderId: "870168186457",
  appId: "1:870168186457:web:ba730d7045afcb40012b48"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export default function MapScreen() {
  const [markers, setMarkers] = useState<MarkerData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const pointsRef = ref(db, 'points/');

    const unsubscribe = onValue(
      pointsRef,
      (snapshot) => {
        const data = snapshot.val() as Record<string, FirebasePoint> | null;

        if (data) {
          const parsedMarkers: MarkerData[] = [];

          Object.keys(data).forEach((key) => {
            const point = data[key];

            if (
              !point ||
              typeof point.coordinates !== 'string' ||
              point.coordinates.trim() === ''
            ) {
              return;
            }

            const [latStr, lonStr] = point.coordinates.split(',');
            const latitude = Number(latStr);
            const longitude = Number(lonStr);

            if (isNaN(latitude) || isNaN(longitude)) {
              console.warn(`Invalid coordinates for point ${key}:`, point.coordinates);
              return;
            }

            parsedMarkers.push({
              id: key,
              name: point.name,
              latitude,
              longitude,
            });
          });

          setMarkers(parsedMarkers);
        } else {
          setMarkers([]);
        }

        setLoading(false);
      },
      (error) => {
        console.error(error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
        <Text>Loading map data...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: -7.6847557, // Yogyakarta
          longitude: 110.5615997,
          latitudeDelta: 0.02,
          longitudeDelta: 0.01,
        }}
        zoomControlEnabled={true}
      >
        {markers.map((marker) => (
          <Marker
            key={marker.id}
            coordinate={{
              latitude: marker.latitude,
              longitude: marker.longitude,
            }}
            title={marker.name}
            description={`Coords: ${marker.latitude}, ${marker.longitude}`}
          />
        ))}
      </MapView>

      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push('/forminputlocation')}
      >
        <FontAwesome name="plus" size={24} color="white" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  map: {
    width: '100%',
    height: '100%',
  },
  fab: {
    position: 'absolute',
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    left: 20,
    bottom: 20,
    backgroundColor: '#0275d8',
    borderRadius: 30,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
});
