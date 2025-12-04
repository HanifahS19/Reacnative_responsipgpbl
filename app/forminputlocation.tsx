import * as Location from "expo-location";
import { Stack } from "expo-router";
import { initializeApp } from "firebase/app";
import { getDatabase, push, ref } from "firebase/database";
import React, { useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

const App = () => {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [accuration, setAccuration] = useState("");
  const [loading, setLoading] = useState(false);

  // Get current location
  const getCoordinates = async () => {
    setLoading(true);
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permission Ditolak",
        "Izin untuk mengakses lokasi tidak diberikan."
      );
      setLoading(false);
      return;
    }

    let loc = await Location.getCurrentPositionAsync({});
    const coords = loc.coords.latitude + "," + loc.coords.longitude;
    setLocation(coords);

    const accuracy = loc.coords.accuracy;
    setAccuration(accuracy + " m");
    setLoading(false);
  };

  // Firebase config
  const firebaseConfig = {
    apiKey: "AIzaSyDNX4xcax2GbTn0o91lMgxw2rUSt2zqwLM",
    authDomain: "reactnative-2025-4ce9e.firebaseapp.com",
    databaseURL: "https://reactnative-2025-4ce9e-default-rtdb.firebaseio.com",
    projectId: "reactnative-2025-4ce9e",
    storageBucket: "reactnative-2025-4ce9e.firebasestorage.app",
    messagingSenderId: "870168186457",
    appId: "1:870168186457:web:ba730d7045afcb40012b48",
  };

  const app = initializeApp(firebaseConfig);
  const db = getDatabase(app);

  const handleSave = () => {
    if (!name || !location) {
      Alert.alert("Validasi", "Nama dan koordinat tidak boleh kosong.");
      return;
    }

    setLoading(true);
    const locationsRef = ref(db, "points/");
    push(locationsRef, {
      name: name,
      coordinates: location,
      accuration: accuration,
    })
      .then(() => {
        Alert.alert("Berhasil", "Data lokasi berhasil disimpan.");
        setName("");
        setLocation("");
        setAccuration("");
        setLoading(false);
      })
      .catch((e) => {
        console.error("Error adding document: ", e);
        Alert.alert("Error", "Gagal menyimpan data.");
        setLoading(false);
      });
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <Stack.Screen options={{ title: "Form Input Lokasi" }} />
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.pageContainer}>
            {/* HEADER CARD */}
            <View style={styles.headerCard}>
              <View style={styles.headerIconWrapper}>
                <Text style={styles.headerIcon}>📍</Text>
              </View>
              <View style={styles.headerTextWrapper}>
                <Text style={styles.headerTitle}>Tambah Titik Lokasi</Text>
                <Text style={styles.headerSubtitle}>
                  Simpan koordinat objek wisata atau lokasi penting dengan
                  mudah dan rapi.
                </Text>
              </View>
            </View>

            {/* FORM CARD */}
            <View style={styles.formCard}>
              {/* Nama Objek */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Nama Objek</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Contoh: Umbul Ponggok"
                  placeholderTextColor="#9CA3AF"
                  value={name}
                  onChangeText={setName}
                />
                <Text style={styles.inputHelper}>
                  Nama lokasi yang ingin kamu simpan.
                </Text>
              </View>

              {/* Koordinat */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Koordinat</Text>
                <TextInput
                  style={styles.input}
                  placeholder="-7.123456,110.654321"
                  placeholderTextColor="#9CA3AF"
                  value={location}
                  onChangeText={setLocation}
                />
                <View style={styles.inlineHelperRow}>
                  <Text style={styles.inputHelper}>Format: latitude,longitude</Text>
                  <Text style={styles.inputHelperStrong}>
                    Contoh: -7.123456,110.654321
                  </Text>
                </View>
              </View>

              {/* Akurasi */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Akurasi</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Misal: 5 m"
                  placeholderTextColor="#9CA3AF"
                  value={accuration}
                  onChangeText={setAccuration}
                />
                <Text style={styles.inputHelper}>
                  Opsional. Akan terisi otomatis jika pakai tombol lokasi.
                </Text>
              </View>

              {/* Tombol Lokasi */}
              <TouchableOpacity
                style={[
                  styles.buttonSecondary,
                  loading && styles.buttonDisabled,
                ]}
                onPress={getCoordinates}
                disabled={loading}
              >
                <Text style={styles.buttonSecondaryText}>
                  {loading ? "Mengambil lokasi..." : "Gunakan Lokasi Saat Ini"}
                </Text>
              </TouchableOpacity>

              {/* Tombol Simpan */}
              <TouchableOpacity
                style={[styles.buttonPrimary, loading && styles.buttonDisabled]}
                onPress={handleSave}
                disabled={loading}
              >
                <Text style={styles.buttonPrimaryText}>
                  {loading ? "Menyimpan..." : "Simpan Lokasi"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  pageContainer: {
    width: "100%",
    maxWidth: 480,
    alignSelf: "center",
  },

  // HEADER CARD
  headerCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#4F46E5",
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  headerIconWrapper: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "rgba(239, 246, 255, 0.95)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  headerIcon: {
    fontSize: 24,
  },
  headerTextWrapper: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#F9FAFB",
    marginBottom: 2,
  },
  headerSubtitle: {
    fontSize: 13,
    color: "#E5E7EB",
  },

  // FORM CARD
  formCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },

  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 15,
    backgroundColor: "#F9FAFB",
    color: "#111827",
  },
  inputHelper: {
    fontSize: 11,
    color: "#9CA3AF",
    marginTop: 4,
  },
  inputHelperStrong: {
    fontSize: 11,
    color: "#4B5563",
    marginTop: 4,
    marginLeft: 6,
    fontWeight: "600",
  },
  inlineHelperRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
    flexWrap: "wrap",
  },

  buttonPrimary: {
    backgroundColor: "#4F46E5",
    borderRadius: 12,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  buttonPrimaryText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: 0.4,
  },
  buttonSecondary: {
    backgroundColor: "#EEF2FF",
    borderRadius: 12,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 4,
    marginBottom: 4,
    borderWidth: 1,
    borderColor: "#C7D2FE",
  },
  buttonSecondaryText: {
    color: "#4F46E5",
    fontSize: 15,
    fontWeight: "600",
    letterSpacing: 0.4,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
});

export default App;
