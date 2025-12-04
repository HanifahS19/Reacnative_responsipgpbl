import * as Location from 'expo-location';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { initializeApp } from "firebase/app";
import { getDatabase, push, ref, update } from "firebase/database";
import React, { useState } from 'react';
import {
  Alert,
  Button,
  StyleSheet,
  Text,
  TextInput,
  View,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

const App = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { id, name: initialName, coordinates: initialCoordinates, accuration: initialAccuration } = params;

  const [name, setName] = useState(initialName);
  const [location, setLocation] = useState(initialCoordinates);
  const [accuration, setAccuration] = useState(initialAccuration);

  // Get current location
  const getCoordinates = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission to access location was denied');
      return;
    }

    let location = await Location.getCurrentPositionAsync({});
    const coords = location.coords.latitude + ',' + location.coords.longitude;
    setLocation(coords);

    const accuracy = location.coords.accuracy;
    setAccuration(accuracy + ' m');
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

  // Alert success update
  const createOneButtonAlert = (callback) =>
    Alert.alert('Success', 'Berhasil memperbarui data', [
      { text: 'OK', onPress: callback },
    ]);

  // Handle update
  const handleUpdate = () => {
    if (!id) {
      Alert.alert("Error", "ID lokasi tidak ditemukan.");
      return;
    }
    const pointRef = ref(db, `points/${id}`);
    update(pointRef, {
      name: name,
      coordinates: location,
      accuration: accuration,
    }).then(() => {
      createOneButtonAlert(() => {
        router.back();
      });
    }).catch((e) => {
      console.error("Error updating document: ", e);
      Alert.alert("Error", "Gagal memperbarui data");
    });
  };

  return (
    <SafeAreaProvider style={styles.safeAreaProvider}>
      <SafeAreaView style={styles.safeArea}>
        <Stack.Screen options={{ title: 'Form Edit Location' }} />
        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.container}>
            {/* Header Card dengan Gradient */}
            <View style={styles.headerCard}>
              <View style={styles.iconContainer}>
                <Text style={styles.iconEmoji}>📍</Text>
              </View>
              <Text style={styles.header}>Edit Lokasi</Text>
              <Text style={styles.subHeader}>
                Perbarui informasi nama objek, koordinat, dan akurasi lokasi Anda
              </Text>
            </View>

            {/* Form Card */}
            <View style={styles.formCard}>
              {/* Nama Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>
                  <Text style={styles.labelIcon}>🏷️</Text> Nama Lokasi
                </Text>
                <View style={styles.inputWrapper}>
                  <TextInput
                    style={styles.input}
                    placeholder="Masukkan nama objek"
                    placeholderTextColor="#9ca3af"
                    value={name as string}
                    onChangeText={setName}
                  />
                </View>
              </View>

              {/* Koordinat Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>
                  <Text style={styles.labelIcon}>🌐</Text> Koordinat
                </Text>
                <Text style={styles.helperText}>
                  Format: latitude, longitude (Contoh: -6.200000, 106.816666)
                </Text>
                <View style={styles.inputWrapper}>
                  <TextInput
                    style={styles.input}
                    placeholder="Masukkan koordinat"
                    placeholderTextColor="#9ca3af"
                    value={location as string}
                    onChangeText={setLocation}
                  />
                </View>
              </View>

              {/* Akurasi Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>
                  <Text style={styles.labelIcon}>🎯</Text> Akurasi
                </Text>
                <Text style={styles.helperText}>
                  Tingkat ketelitian (Contoh: 5 m atau 5 meter)
                </Text>
                <View style={styles.inputWrapper}>
                  <TextInput
                    style={styles.input}
                    placeholder="Masukkan akurasi"
                    placeholderTextColor="#9ca3af"
                    value={accuration as string}
                    onChangeText={setAccuration}
                  />
                </View>
              </View>

              {/* Action Buttons */}
              <View style={styles.buttonContainer}>
                <TouchableOpacity 
                  style={styles.locationButton}
                  onPress={getCoordinates}
                  activeOpacity={0.8}
                >
                  <Text style={styles.locationButtonText}>📍 Dapatkan Lokasi Saat Ini</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={styles.updateButton}
                  onPress={handleUpdate}
                  activeOpacity={0.8}
                >
                  <Text style={styles.updateButtonText}>✓ Perbarui Data</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  safeAreaProvider: {
    backgroundColor: '#f0f9ff',
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#f0f9ff',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 10,
  },
  headerCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 24,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#0ea5e9',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#e0f2fe',
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#e0f2fe',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconEmoji: {
    fontSize: 32,
  },
  header: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0c4a6e',
    marginBottom: 8,
    textAlign: 'center',
  },
  subHeader: {
    fontSize: 14,
    textAlign: 'center',
    color: '#64748b',
    lineHeight: 20,
  },
  formCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 8,
    letterSpacing: 0.3,
  },
  labelIcon: {
    fontSize: 16,
  },
  helperText: {
    fontSize: 12,
    color: '#94a3b8',
    marginBottom: 8,
    fontStyle: 'italic',
  },
  inputWrapper: {
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#e2e8f0',
  },
  input: {
    height: 50,
    paddingHorizontal: 16,
    fontSize: 15,
    backgroundColor: '#f8fafc',
    color: '#1e293b',
  },
  buttonContainer: {
    marginTop: 8,
    gap: 12,
  },
  locationButton: {
    backgroundColor: '#0ea5e9',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    shadowColor: '#0ea5e9',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  locationButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  updateButton: {
    backgroundColor: '#10b981',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    shadowColor: '#10b981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  updateButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});

export default App;