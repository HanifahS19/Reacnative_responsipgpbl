import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Dimensions,
  ActivityIndicator,
  StatusBar,
} from "react-native";
import { LineChart } from "react-native-chart-kit";
import firebase from "firebase/compat/app";
import "firebase/compat/database";
import { useLikeBookmark } from "../LikeBookmarkContext";

// Konfigurasi Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDNX4xcax2GbTn0o91lMgxw2rUSt2zqwLM",
  authDomain: "reactnative-2025-4ce9e.firebaseapp.com",
  databaseURL: "https://reactnative-2025-4ce9e-default-rtdb.firebaseio.com",
  projectId: "reactnative-2025-4ce9e",
  storageBucket: "reactnative-2025-4ce9e.firebasestorage.app",
  messagingSenderId: "870168186457",
  appId: "1:870168186457:web:ba730d7045afcb40012b48",
};

// Inisialisasi Firebase
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

interface DataChart {
  labels: string[];
  kunjungan: number[];
}

export default function ChartPage() {
  const [dataChart, setDataChart] = useState<DataChart>({
    labels: [],
    kunjungan: [],
  });

  const [loading, setLoading] = useState<boolean>(true);

  // Ambil total suka dan bookmark dari Context
  const { likes, bookmarks } = useLikeBookmark();
  const totalLiked = Object.values(likes).filter(Boolean).length;
  const totalBookmarked = Object.values(bookmarks).filter(Boolean).length;

  // Ambil data titik & koordinat dari Firebase (untuk grafik kunjungan)
  useEffect(() => {
    const dbRef = firebase.database().ref("/points");

    dbRef.on("value", (snapshot) => {
      const data = snapshot.val();

      if (data) {
        const keys = Object.keys(data);

        // label = nama lokasi
        const labels: string[] = keys.map((key) => {
          const item = data[key];
          return item.name || "No Name";
        });

        // kunjungan = jumlah kumulatif titik: 1, 2, 3, ..., N
        const kunjungan: number[] = keys.map((_, index) => index + 1);

        setDataChart({ labels, kunjungan });
      }

      setLoading(false);
    });

    return () => dbRef.off();
  }, []);

  const totalDataCount = dataChart.labels.length;

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#38bdf8" />
        <Text style={styles.loadingText}>Mengambil data...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <StatusBar barStyle="dark-content" backgroundColor="#e5e7eb" />

      {/* HEADER */}
      <View style={styles.headerWrapper}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Ringkasan Pariwisata</Text>
          <Text style={styles.headerSubtitle}>
            Statistik jumlah titik, jumlah suka, bookmark, dan grafik kunjungan.
          </Text>
        </View>
      </View>

      {/* KARTU 1 - TOTAL TITIK */}
      <View style={styles.card}>
        <Text style={styles.cardLabel}>Total Titik Lokasi</Text>
        <Text style={[styles.totalText, { color: "#16a34a" }]}>
          {totalDataCount}
        </Text>
        <Text style={styles.cardHint}>
          Total titik lokasi yang tersimpan di database Firebase.
        </Text>
      </View>

      {/* KARTU 2 - TOTAL SUKA */}
      <View style={styles.card}>
        <Text style={styles.cardLabel}>Total Wisata Disukai (Love)</Text>
        <Text style={[styles.totalText, { color: "#ef4444" }]}>
          {totalLiked}
        </Text>
        <Text style={styles.cardHint}>
          Jumlah wisata yang kamu beri ikon hati merah.
        </Text>
      </View>

      {/* KARTU 3 - TOTAL BOOKMARK */}
      <View style={styles.card}>
        <Text style={styles.cardLabel}>Total Wisata Bookmark</Text>
        <Text style={[styles.totalText, { color: "#facc15" }]}>
          {totalBookmarked}
        </Text>
        <Text style={styles.cardHint}>
          Jumlah wisata yang kamu simpan menggunakan ikon bookmark kuning.
        </Text>
      </View>

      {/* KARTU 4 - GRAFIK KUMULATIF TITIK */}
      <View style={styles.card}>
        <View style={styles.cardHeaderRow}>
          <Text style={styles.cardLabel}>Grafik Jumlah </Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              {dataChart.kunjungan.length} titik
            </Text>
          </View>
        </View>

        <Text style={styles.chartSubtitle}>
          Menampilkan kenaikan jumlah titik lokasi secara kumulatif.
        </Text>

        <LineChart
          data={{
            labels: dataChart.kunjungan.map((_, idx) => `${idx + 1}`),
            datasets: [
              {
                data: dataChart.kunjungan,
                color: () => "#38bdf8",
                strokeWidth: 2,
              },
            ],
          }}
          width={Dimensions.get("window").width - 32}
          height={230}
          withVerticalLabels={false}
          chartConfig={{
            backgroundColor: "#eff6ff",
            backgroundGradientFrom: "#eff6ff",
            backgroundGradientTo: "#e0f2fe",
            decimalPlaces: 0,
            color: (opacity = 1) => `rgba(56, 189, 248, ${opacity})`,
            labelColor: () => "transparent",
            propsForDots: {
              r: "4",
              strokeWidth: "2",
              stroke: "#0ea5e9",
            },
            propsForBackgroundLines: {
              stroke: "#d1d5db",
              strokeDasharray: "4,4",
            },
          }}
          bezier
          style={styles.chart}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#e5e7eb" },
  content: { paddingHorizontal: 16, paddingBottom: 24, paddingTop: 16 },

  headerWrapper: { marginBottom: 16 },
  header: {
    backgroundColor: "#4f46e5",
    borderRadius: 18,
    paddingVertical: 16,
    paddingHorizontal: 18,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#ffffff",
    textAlign: "center",
  },
  headerSubtitle: {
    fontSize: 13,
    color: "#e0e7ff",
    textAlign: "center",
    marginTop: 4,
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#d1d5db",
  },
  cardLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  cardHint: {
    marginTop: 4,
    fontSize: 12,
    color: "#6b7280",
  },
  totalText: {
    fontSize: 38,
    fontWeight: "800",
    marginTop: 8,
  },

  cardHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  badge: {
    backgroundColor: "#e0f2fe",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 50,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#0369a1",
  },
  chart: {
    marginTop: 8,
    borderRadius: 16,
    marginLeft: -36,
  },
  chartSubtitle: {
    fontSize: 12,
    color: "#6b7280",
    marginBottom: 8,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#e5e7eb",
  },
  loadingText: {
    marginTop: 8,
    color: "#374151",
  },
});
