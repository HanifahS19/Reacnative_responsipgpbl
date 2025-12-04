import React, { useState, useEffect, useCallback } from "react";
import {
  StyleSheet,
  View,
  SectionList,
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity,
  Linking,
  Alert,
} from "react-native";
import { initializeApp } from "firebase/app";
import {
  getDatabase,
  ref,
  onValue,
  remove,
  get,
} from "firebase/database";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { useRouter } from "expo-router";
import * as FileSystem from "expo-file-system/legacy";
import * as Sharing from "expo-sharing";

export default function LokasiScreen() {
  // Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyDNX4xcax2GbTn0o91lMgxw2rUSt2zqwLM",
    authDomain: "reactnative-2025-4ce9e.firebaseapp.com",
    databaseURL: "https://reactnative-2025-4ce9e-default-rtdb.firebaseio.com",
    projectId: "reactnative-2025-4ce9e",
    storageBucket: "reactnative-2025-4ce9e.firebasestorage.app",
    messagingSenderId: "870168186457",
    appId: "1:870168186457:web:ba730d7045afcb40012b48",
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const db = getDatabase(app);

  const [sections, setSections] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const handlePress = (coordinates: string) => {
    const [latitude, longitude] = coordinates
      .split(",")
      .map((coord) => coord.trim());
    const url = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
    Linking.openURL(url);
  };

  const handleDelete = (id: string) => {
    Alert.alert(
      "Hapus Lokasi",
      "Apakah Anda yakin ingin menghapus lokasi ini?",
      [
        { text: "Batal", style: "cancel" },
        {
          text: "Hapus",
          onPress: () => {
            const pointRef = ref(db, `points/${id}`);
            remove(pointRef);
          },
          style: "destructive",
        },
      ]
    );
  };

  useEffect(() => {
    const pointsRef = ref(db, "points/");

    const unsubscribe = onValue(
      pointsRef,
      (snapshot) => {
        const data = snapshot.val();
        if (data) {
          const pointsArray = Object.keys(data).map((key) => ({
            id: key,
            ...data[key],
          }));

          const formattedData = [
            {
              title: "Lokasi Tersimpan",
              data: pointsArray,
            },
          ];

          setSections(formattedData);
        } else {
          setSections([]);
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

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const router = useRouter();

  // TIDAK mengubah logika edit, hanya tetap pakai router.push seperti sebelumnya
  const handleEdit = (item: any) => {
    router.push({
      pathname: "/formeditlocation",
      params: {
        id: item.id,
        name: item.name,
        coordinates: item.coordinates,
        accuration: item.accuration || "",
      },
    });
  };

  // ========= DOWNLOAD CSV =========
  const handleDownloadCSV = async () => {
    try {
      setDownloading(true);

      const pointsRef = ref(db, "points/");
      const snapshot = await get(pointsRef);

      if (!snapshot.exists()) {
        Alert.alert("Info", "Tidak ada data lokasi untuk diunduh.");
        return;
      }

      const data = snapshot.val();

      // Header CSV: nama, coordinate, accurate
      const header = "nama,coordinate,accurate\n";

      const rows = Object.keys(data).map((key) => {
        const item = data[key] || {};
        const nama = (item.name ?? "").toString().replace(/"/g, '""');
        const coordinate = (item.coordinates ?? "")
          .toString()
          .replace(/"/g, '""');
        const accurate = (item.accuration ?? "")
          .toString()
          .replace(/"/g, '""');

        return `"${nama}","${coordinate}","${accurate}"`;
      });

      const csvContent = header + rows.join("\n");

      const fileUri = FileSystem.documentDirectory + "lokasi_points.csv";

      await FileSystem.writeAsStringAsync(fileUri, csvContent);

      const isAvailable = await Sharing.isAvailableAsync();

      if (isAvailable) {
        await Sharing.shareAsync(fileUri, {
          mimeType: "text/csv",
          dialogTitle: "Download Data Lokasi (CSV)",
          UTI: "public.comma-separated-values-text",
        });
      } else {
        Alert.alert(
          "Berhasil",
          `File CSV tersimpan di: ${fileUri}\nSilakan salin secara manual.`
        );
      }
    } catch (error) {
      console.error("Error download CSV:", error);
      Alert.alert("Error", "Gagal mengunduh data CSV.");
    } finally {
      setDownloading(false);
    }
  };

  if (loading) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ActivityIndicator size="large" />
        <ThemedText style={styles.loadingText}>
          Memuat data lokasi...
        </ThemedText>
      </ThemedView>
    );
  }

  return (
    <View style={styles.container}>
      {/* BAR ATAS + TOMBOL DOWNLOAD */}
      <View style={styles.topBar}>
        <View style={styles.topBarLeft}>
          <FontAwesome5
            name="map-marked-alt"
            size={18}
            color="#1f2937"
            style={{ marginRight: 8 }}
          />
          <ThemedText style={styles.topBarTitle}>
            Daftar Lokasi Tersimpan
          </ThemedText>
        </View>

        <TouchableOpacity
          style={styles.downloadButton}
          onPress={handleDownloadCSV}
          disabled={downloading}
          activeOpacity={0.85}
        >
          {downloading ? (
            <ActivityIndicator size="small" color="#ffffff" />
          ) : (
            <>
              <FontAwesome5
                name="download"
                size={13}
                color="#ffffff"
                style={{ marginRight: 6 }}
              />
              <ThemedText style={styles.downloadButtonText}>
                Download CSV
              </ThemedText>
            </>
          )}
        </TouchableOpacity>
      </View>

      {sections.length > 0 ? (
        <SectionList
          sections={sections}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <View style={styles.cardWrapper}>
              <TouchableOpacity
                style={styles.item}
                onPress={() => handlePress(item.coordinates)}
                activeOpacity={0.85}
              >
                <View style={styles.itemHeaderRow}>
                  <FontAwesome5
                    name="map-marker-alt"
                    size={18}
                    color="#2563eb"
                    style={styles.locationIcon}
                  />
                  <ThemedText style={styles.itemName} numberOfLines={1}>
                    {item.name}
                  </ThemedText>
                </View>

                <ThemedText style={styles.itemCoordinates} numberOfLines={1}>
                  {item.coordinates}
                </ThemedText>

                {item.accuration && (
                  <ThemedText style={styles.itemAccuration}>
                    Akurasi: {item.accuration}
                  </ThemedText>
                )}
              </TouchableOpacity>

              <View style={styles.actionButtons}>
                <TouchableOpacity
                  style={styles.editButton}
                  onPress={() => handleEdit(item)}
                >
                  <FontAwesome5 name="pencil-alt" size={16} color="#f97316" />
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => handleDelete(item.id)}
                  style={styles.deleteButton}
                >
                  <FontAwesome5 name="trash" size={16} color="#dc2626" />
                </TouchableOpacity>
              </View>
            </View>
          )}
          renderSectionHeader={({ section: { title } }) => (
            <ThemedText style={styles.header}>{title}</ThemedText>
          )}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      ) : (
        <ThemedView style={styles.emptyState}>
          <FontAwesome5
            name="map-marked-alt"
            size={40}
            color="#9ca3af"
            style={{ marginBottom: 12 }}
          />
          <ThemedText style={styles.emptyTitle}>
            Tidak ada data lokasi
          </ThemedText>
          <ThemedText style={styles.emptySubtitle}>
            Tambahkan lokasi baru dari halaman peta atau formulir lokasi.
          </ThemedText>
        </ThemedView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eef3f8",
  },

  topBar: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 4,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  topBarLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  topBarTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },

  downloadButton: {
    backgroundColor: "#0f766e",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    flexDirection: "row",
    alignItems: "center",
  },
  downloadButtonText: {
    color: "#ffffff",
    fontSize: 13,
    fontWeight: "600",
  },

  listContent: {
    paddingTop: 8,
    paddingBottom: 24,
  },

  header: {
    fontSize: 18,
    fontWeight: "700",
    backgroundColor: "#003366",
    color: "#fff",
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginHorizontal: 16,
    marginTop: 4,
    marginBottom: 10,
    borderRadius: 14,
    textAlign: "center",
  },

  cardWrapper: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 16,
    marginBottom: 12,
  },

  item: {
    flex: 1,
    backgroundColor: "#ffffff",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 3,
  },

  itemHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  locationIcon: {
    marginRight: 8,
  },

  itemName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#003366",
    flexShrink: 1,
  },

  itemCoordinates: {
    fontSize: 13,
    color: "#4b5563",
    marginTop: 2,
  },

  itemAccuration: {
    fontSize: 12,
    color: "#6b7280",
    marginTop: 4,
  },

  actionButtons: {
    flexDirection: "column",
    marginLeft: 10,
  },

  editButton: {
    backgroundColor: "#fff7ed",
    padding: 8,
    borderRadius: 999,
    marginBottom: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.12,
    shadowRadius: 2,
    elevation: 2,
  },

  deleteButton: {
    backgroundColor: "#fef2f2",
    padding: 8,
    borderRadius: 999,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.12,
    shadowRadius: 2,
    elevation: 2,
  },

  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#eef3f8",
  },
  loadingText: {
    marginTop: 8,
    fontSize: 14,
    color: "#4b5563",
  },

  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    backgroundColor: "#eef3f8",
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#374151",
    textAlign: "center",
    marginBottom: 4,
  },
  emptySubtitle: {
    fontSize: 14,
    color: "#6b7280",
    textAlign: "center",
  },
});
