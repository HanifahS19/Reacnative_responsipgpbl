// app/explore.tsx
import React from "react";
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

const DETAIL_DATA: Record<
  string,
  {
    kategori: string;
    title: string;
    jam: string;
    rating: string;
    fasilitas: string;
    kegiatan: string;
    kontak: string;
  }
> = {
  // 🌿 Wisata Alam
  "umbul-ponggok": {
    kategori: "🌿 Wisata Alam Klaten",
    title: "🌊 Umbul Ponggok",
    jam: "07.00 – 17.00 WIB",
    rating: "★★★★☆ (4.6/5)",
    fasilitas:
      "Parkir luas, kamar ganti, loker, mushola, warung makan, penyewaan alat snorkeling & kamera underwater",
    kegiatan: "Snorkeling, diving ringan, underwater photography, renang",
    kontak: "IG: @umbulponggok",
  },
  "umbul-manten": {
    kategori: "🌿 Wisata Alam Klaten",
    title: "🌿 Umbul Manten",
    jam: "07.00 – 17.00 WIB",
    rating: "★★★★☆ (4.4/5)",
    fasilitas: "Toilet, parkir, gazebo, kamar ganti",
    kegiatan: "Renang, foto alam, relaksasi",
    kontak: "– (informasi umum via Google Maps)",
  },
  "umbul-sigedang": {
    kategori: "🌿 Wisata Alam Klaten",
    title: "💧 Umbul Sigedang – Kapilaler",
    jam: "06.00 – 17.00 WIB",
    rating: "★★★★☆ (4.5/5)",
    fasilitas: "Parkir, kamar ganti, toilet, warung",
    kegiatan: "Renang, foto, bermain air",
    kontak: "– (umum)",
  },
  "rowo-jombor": {
    kategori: "🌿 Wisata Alam Klaten",
    title: "🚣 Rowo Jombor",
    jam: "24 Jam",
    rating: "★★★★☆ (4.3/5)",
    fasilitas: "Kuliner apung, perahu wisata, area parkir",
    kegiatan: "Naik perahu, mancing, kuliner, foto sunset",
    kontak: "Banyak warung apung lokal (umum)",
  },
  "bukit-cinta-bayat": {
    kategori: "🌿 Wisata Alam Klaten",
    title: "⛰️ Bukit Cinta Bayat",
    jam: "24 Jam",
    rating: "★★★☆☆ (4.1/5)",
    fasilitas: "Gardu pandang, area foto, warung kecil, parkir",
    kegiatan: "Trekking ringan, foto panorama, sunrise/sunset hunting",
    kontak: "–",
  },

  // 🏛️ Wisata Sejarah & Budaya
  "candi-prambanan": {
    kategori: "🏛️ Wisata Sejarah & Budaya",
    title: "🏯 Candi Prambanan (Masuk wilayah Klaten – Sleman)",
    jam: "06.00 – 17.00 WIB",
    rating: "★★★★★ (4.8/5)",
    fasilitas:
      "Audio guide, shuttle, toilet, restoran, pusat oleh-oleh",
    kegiatan: "Tur sejarah, foto, nonton Ramayana Ballet",
    kontak: "IG: @prambananpark",
  },
  "candi-plaosan": {
    kategori: "🏛️ Wisata Sejarah & Budaya",
    title: "🏯 Candi Plaosan (Lor & Kidul)",
    jam: "07.00 – 17.00 WIB",
    rating: "★★★★☆ (4.7/5)",
    fasilitas: "Parkir, toilet, area foto, pemandu lokal",
    kegiatan: "Foto prewedding, jelajah candi, belajar sejarah",
    kontak: "– (pengelolaan lokal)",
  },
  "candi-sewu": {
    kategori: "🏛️ Wisata Sejarah & Budaya",
    title: "🏯 Candi Sewu",
    jam: "07.00 – 16.00 WIB",
    rating: "★★★★☆ (4.6/5)",
    fasilitas: "Area parkir, toilet, jalur wisata terhubung Prambanan",
    kegiatan: "Foto, tur sejarah",
    kontak: "–",
  },
  "candi-sojiwan": {
    kategori: "🏛️ Wisata Sejarah & Budaya",
    title: "🏯 Candi Sojiwan",
    jam: "07.00 – 17.00 WIB",
    rating: "★★★★☆ (4.6/5)",
    fasilitas: "Parkir, toilet, taman, gazebo",
    kegiatan: "Edukasi sejarah, foto, jalan santai",
    kontak: "IG: @candisojiwan",
  },
  "candi-merak": {
    kategori: "🏛️ Wisata Sejarah & Budaya",
    title: "🏯 Candi Merak",
    jam: "07.00 – 17.00 WIB",
    rating: "★★★☆☆ (4.2/5)",
    fasilitas: "Parkir kecil, toilet sederhana",
    kegiatan: "Foto, wisata sejarah",
    kontak: "–",
  },

  // 💦 Wisata Air
  "waterpark-jatinom": {
    kategori: "💦 Wisata Air",
    title: "🏊 Waterpark Jatinom / Jatirono",
    jam: "08.00 – 17.00 WIB",
    rating: "★★★★☆ (4.3/5)",
    fasilitas: "Kolam dewasa-anak, seluncuran, kantin, gazebo, toilet",
    kegiatan: "Renang keluarga, bermain air, piknik",
    kontak: "– (umum)",
  },
  "tirta-mandala": {
    kategori: "💦 Wisata Air",
    title: "🏊 Kolam Renang Tirta Mandala",
    jam: "07.00 – 17.00 WIB",
    rating: "★★★★☆ (4.4/5)",
    fasilitas: "Kolam olahraga, ruang ganti, kantin, tempat duduk",
    kegiatan: "Renang, latihan olahraga",
    kontak: "–",
  },

  // 📚 Wisata Edukasi
  "desa-wisata-ponggok": {
    kategori: "📚 Wisata Edukasi",
    title: "🏘️ Desa Wisata Ponggok",
    jam: "08.00 – 17.00 WIB",
    rating: "★★★★☆ (4.5/5)",
    fasilitas: "Paket wisata, homestay, wahana air, pusat UMKM",
    kegiatan: "Edukasi desa, permainan air, budaya lokal",
    kontak: "IG: @desawisataponggok",
  },
  "desa-wisata-melikan": {
    kategori: "📚 Wisata Edukasi",
    title: "🏺 Desa Wisata Melikan (Sentra Gerabah)",
    jam: "08.00 – 16.00 WIB",
    rating: "★★★★☆ (4.4/5)",
    fasilitas: "Workshop gerabah, toko kerajinan",
    kegiatan: "Membuat gerabah, tur kampung kerajinan",
    kontak: "– (umum)",
  },
  "kampung-batik-karanganom": {
    kategori: "📚 Wisata Edukasi",
    title: "🎨 Kampung Batik Karanganom",
    jam: "08.00 – 16.00 WIB",
    rating: "★★★★☆ (4.4/5)",
    fasilitas: "Galeri batik, workshop membatik",
    kegiatan: "Belajar membatik, belanja batik lokal",
    kontak: "–",
  },
  "agrowisata-hidroponik": {
    kategori: "📚 Wisata Edukasi",
    title: "🌱 Agrowisata Hidroponik Klaten (lokal)",
    jam: "08.00 – 16.00 WIB",
    rating: "★★★★☆ (4.3/5)",
    fasilitas: "Greenhouse, area edukasi, toko hasil bumi",
    kegiatan: "Belajar hidroponik, panen sayur",
    kontak: "Tergantung lokasi (umum)",
  },

  // 🍽️ Wisata Kuliner
  "sate-kambing-mendo": {
    kategori: "🍽️ Wisata Kuliner",
    title: "🔥 Sate Kambing Mendo",
    jam: "09.00 – 21.00 WIB",
    rating: "★★★★☆ (4.5/5)",
    fasilitas: "Tempat makan luas, parkir, mushola",
    kegiatan: "Wisata kuliner khas Klaten",
    kontak: "Google Maps (resmi)",
  },
  "soto-bebek-cendana": {
    kategori: "🍽️ Wisata Kuliner",
    title: "🍲 Soto Bebek Cendana",
    jam: "08.00 – 15.00 WIB",
    rating: "★★★★☆ (4.4/5)",
    fasilitas: "Tempat makan, parkir",
    kegiatan: "Mencicipi kuliner unik bebek",
    kontak: "–",
  },
  "ikan-bakar-rowo-jombor": {
    kategori: "🍽️ Wisata Kuliner",
    title: "🐟 Ikan Bakar Rowo Jombor",
    jam: "10.00 – 20.00 WIB",
    rating: "★★★★☆ (4.3/5)",
    fasilitas: "Saung apung, parkir, toilet",
    kegiatan: "Santap ikan bakar, makan apung, foto",
    kontak: "Sesuai warung (umum)",
  },

  // 🕌 Wisata Religi
  "makam-sunan-pandanaran": {
    kategori: "🕌 Wisata Religi",
    title: "🕌 Makam Sunan Pandanaran (Bayat)",
    jam: "24 Jam",
    rating: "★★★★☆ (4.5/5)",
    fasilitas: "Area parkir, toko oleh-oleh, toilet",
    kegiatan: "Ziarah, wisata religi",
    kontak: "–",
  },
  "masjid-agung-al-aqsha": {
    kategori: "🕌 Wisata Religi",
    title: "🕌 Masjid Agung Al Aqsha Klaten",
    jam: "24 Jam",
    rating: "★★★★☆ (4.6/5)",
    fasilitas: "Area parkir besar, AC, taman, kantor takmir",
    kegiatan: "Ibadah, wisata religi, foto arsitektur",
    kontak: "IG: @masjidalakshaklaten",
  },
  "gua-maria-sonahram": {
    kategori: "🕌 Wisata Religi",
    title: "⛪ Gua Maria Sonahram",
    jam: "06.00 – 18.00 WIB",
    rating: "★★★★☆ (4.5/5)",
    fasilitas: "Taman doa, parkir, toilet",
    kegiatan: "Doa, ziarah, kontemplasi",
    kontak: "–",
  },

  // 🎨 Wisata Seni & Kerajinan
  "sentra-gerabah-bayat": {
    kategori: "🎨 Wisata Seni & Kerajinan",
    title: "🏺 Sentra Gerabah Bayat",
    jam: "08.00 – 16.00 WIB",
    rating: "★★★★☆ (4.4/5)",
    fasilitas: "Workshop kerajinan, galeri",
    kegiatan: "Membuat gerabah, belanja kerajinan",
    kontak: "–",
  },
  "kampung-batik-girilayu": {
    kategori: "🎨 Wisata Seni & Kerajinan",
    title: "🎨 Kampung Batik Girilayu",
    jam: "08.00 – 16.00 WIB",
    rating: "★★★★☆ (4.6/5)",
    fasilitas: "Galeri batik, workshop",
    kegiatan: "Membatik, tur batik klasik",
    kontak: "IG: @batikgirilayu (umum)",
  },

  // 🧗‍♂️ Wisata Petualangan
  "tebing-watu-prahu": {
    kategori: "🧗‍♂️ Wisata Petualangan",
    title: "🪨 Tebing Watu Prahu",
    jam: "24 Jam",
    rating: "★★★★☆ (4.3/5)",
    fasilitas: "Spot foto, area trekking",
    kegiatan: "Trekking, foto, jelajah tebing",
    kontak: "–",
  },
  "bukit-cinta-bayat-trekking": {
    kategori: "🧗‍♂️ Wisata Petualangan",
    title: "⛰️ Bukit Cinta Bayat (Trekking)",
    jam: "24 Jam",
    rating: "★★★☆☆ (4.1/5)",
    fasilitas: "Gardu pandang, warung kecil",
    kegiatan: "Trekking, hunting foto alam",
    kontak: "–",
  },
};

const KlatenWisataScreen = () => {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const data = id ? DETAIL_DATA[id] : undefined;

  if (!data) {
    return (
      <View style={styles.center}>
        <Text style={styles.notFound}>
          Data wisata tidak ditemukan untuk id: {String(id)}
        </Text>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backText}>⬅ Kembali</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      {/* HEADER ATAS */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backTiny}>⬅</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Panduan Wisata Klaten</Text>
        <Text style={styles.headerSubtitle}>{data.kategori}</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* CARD UTAMA */}
        <View style={styles.card}>
          <Text style={styles.spotTitle}>{data.title}</Text>

          {/* CHIP / BADGE */}
          <View style={styles.chipRow}>
            <View style={styles.chip}>
              <Text style={styles.chipLabel}>Jam Operasional</Text>
              <Text style={styles.chipValue}>{data.jam}</Text>
            </View>
            <View style={styles.chip}>
              <Text style={styles.chipLabel}>Rating</Text>
              <Text style={styles.chipValue}>{data.rating}</Text>
            </View>
          </View>

          {/* SECTION DETAIL */}
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>🏞️ Fasilitas Utama</Text>
            <Text style={styles.sectionText}>{data.fasilitas}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionLabel}>🎯 Kegiatan yang Bisa Dilakukan</Text>
            <Text style={styles.sectionText}>{data.kegiatan}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionLabel}>📞 Kontak / Sosial Media</Text>
            <Text style={styles.sectionText}>{data.kontak}</Text>
          </View>
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#eef2ff",
  },
  header: {
    backgroundColor: "#4f46e5",
    paddingTop: 20,
    paddingBottom: 18,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    elevation: 4,
  },
  backTiny: {
    fontSize: 18,
    color: "#c7d2fe",
    marginBottom: 6,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#eef2ff",
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#c7d2fe",
    marginTop: 4,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 16,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  spotTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#0f172a",
    marginBottom: 12,
  },
  chipRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
    flexWrap: "wrap",
  },
  chip: {
    backgroundColor: "#eef2ff",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 999,
  },
  chipLabel: {
    fontSize: 11,
    color: "#4f46e5",
    fontWeight: "600",
  },
  chipValue: {
    fontSize: 13,
    color: "#1f2933",
    fontWeight: "600",
  },
  section: {
    marginTop: 10,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 4,
  },
  sectionText: {
    fontSize: 14,
    color: "#4b5563",
    lineHeight: 20,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#eef2ff",
    padding: 16,
  },
  notFound: {
    fontSize: 16,
    color: "#ef4444",
    textAlign: "center",
    marginBottom: 12,
  },
  backBtn: {
    backgroundColor: "#4f46e5",
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 999,
    marginTop: 4,
  },
  backText: {
    color: "#eef2ff",
    fontWeight: "600",
  },
});

export default KlatenWisataScreen;
