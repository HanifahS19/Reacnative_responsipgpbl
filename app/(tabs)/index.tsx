import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  SectionList,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { router } from "expo-router";
import { FontAwesome } from "@expo/vector-icons";
import { useLikeBookmark } from "../LikeBookmarkContext";

const DATA = [
  {
    title: "🌿 Wisata Alam",
    data: [
      {
        id: "umbul-ponggok",
        name: "Umbul Ponggok",
        desc: "Tempat snorkeling air tawar dengan air sangat jernih dan spot foto bawah air.",
      },
      {
        id: "umbul-manten",
        name: "Umbul Manten",
        desc: "Kolam alami dengan dua pohon besar, suasana tenang untuk relaksasi.",
      },
      {
        id: "umbul-sigedang",
        name: "Umbul Sigedang – Kapilaler",
        desc: "Mata air sangat dingin dan jernih, cocok untuk berenang santai.",
      },
      {
        id: "rowo-jombor",
        name: "Rowo Jombor",
        desc: "Danau luas dengan kuliner apung dan pemandangan sunset.",
      },
      {
        id: "bukit-cinta-bayat",
        name: "Bukit Cinta Bayat",
        desc: "Bukit untuk hiking ringan dan spot foto panorama.",
      },
    ],
  },
  {
    title: "🏛️ Wisata Sejarah & Budaya",
    data: [
      {
        id: "candi-prambanan",
        name: "Candi Prambanan",
        desc: "Candi Hindu terbesar di Indonesia, sangat megah dan bersejarah.",
      },
      {
        id: "candi-plaosan",
        name: "Candi Plaosan",
        desc: "Candi kembar Buddha, halamannya luas dan fotogenik.",
      },
      {
        id: "candi-sewu",
        name: "Candi Sewu",
        desc: "Kompleks candi Buddha dekat Prambanan, cocok untuk foto sejarah.",
      },
      {
        id: "candi-sojiwan",
        name: "Candi Sojiwan",
        desc: "Candi Buddha Jawa, cocok untuk wisata edukasi.",
      },
      {
        id: "candi-merak",
        name: "Candi Merak",
        desc: "Candi kecil di pedesaan dengan suasana sejuk.",
      },
    ],
  },
  {
    title: "💦 Wisata Air",
    data: [
      {
        id: "waterpark-jatinom",
        name: "Waterpark Jatinom/Jatirono",
        desc: "Kolam renang dengan wahana keluarga lengkap.",
      },
      {
        id: "tirta-mandala",
        name: "Kolam Renang Tirta Mandala",
        desc: "Kolam renang bersih dan luas untuk olahraga.",
      },
    ],
  },
  {
    title: "📚 Wisata Edukasi",
    data: [
      {
        id: "desa-wisata-ponggok",
        name: "Desa Wisata Ponggok",
        desc: "Wisata edukasi, permainan air, dan budaya masyarakat.",
      },
      {
        id: "desa-wisata-melikan",
        name: "Desa Wisata Melikan",
        desc: "Sentra gerabah, bisa belajar membuat gerabah.",
      },
      {
        id: "batik-karanganom",
        name: "Kampung Batik Karanganom",
        desc: "Belajar membatik khas Klaten.",
      },
      {
        id: "agrowisata-hidroponik",
        name: "Agrowisata Hidroponik",
        desc: "Belajar menanam sayuran modern (hidroponik).",
      },
    ],
  },
  {
    title: "🍽️ Wisata Kuliner",
    data: [
      {
        id: "sate-kambing-mendo",
        name: "Sate Kambing Mendo",
        desc: "Sate kambing muda yang empuk, kuliner khas Klaten.",
      },
      {
        id: "soto-bebek-cendana",
        name: "Soto Bebek Cendana",
        desc: "Soto bening dengan daging bebek lembut.",
      },
      {
        id: "ikan-bakar-rowo-jombor",
        name: "Ikan Bakar Rowo Jombor",
        desc: "Kuliner apung dengan ikan bakar segar.",
      },
    ],
  },
  {
    title: "🕌 Wisata Religi",
    data: [
      {
        id: "makam-sunan-pandanaran",
        name: "Makam Sunan Pandanaran",
        desc: "Situs religi penting untuk ziarah.",
      },
      {
        id: "masjid-agung-al-aqsha",
        name: "Masjid Agung Al Aqsha",
        desc: "Masjid megah dan ikon religi Klaten.",
      },
      {
        id: "gua-maria-sonahram",
        name: "Gua Maria Sonahram",
        desc: "Tempat ziarah Katolik yang hening.",
      },
    ],
  },
  {
    title: "🎨 Wisata Seni & Kerajinan",
    data: [
      {
        id: "sentra-gerabah-bayat",
        name: "Sentra Gerabah Bayat",
        desc: "Tempat pembuatan gerabah tradisional.",
      },
      {
        id: "kampung-batik-girilayu",
        name: "Kampung Batik Girilayu",
        desc: "Desa pengrajin batik tulis.",
      },
    ],
  },
  {
    title: "🧗‍♂️ Wisata Petualangan",
    data: [
      {
        id: "tebing-watu-prahu",
        name: "Tebing Watu Prahu",
        desc: "Tebing indah, cocok untuk foto dan trekking ringan.",
      },
      {
        id: "bukit-cinta-bayat-trekking",
        name: "Bukit Cinta Bayat (Trekking)",
        desc: "Jalur trekking ringan dengan panorama luas.",
      },
    ],
  },
];

const CATEGORIES = [
  { id: "all", label: "Semua" },
  { id: "alam", label: "Alam" },
  { id: "sejarah", label: "Sejarah" },
  { id: "air", label: "Air" },
  { id: "edukasi", label: "Edukasi" },
  { id: "kuliner", label: "Kuliner" },
  { id: "religi", label: "Religi" },
  { id: "seni", label: "Seni" },
  { id: "petualangan", label: "Petualangan" },
];

type CategoryId =
  | "all"
  | "alam"
  | "sejarah"
  | "air"
  | "edukasi"
  | "kuliner"
  | "religi"
  | "seni"
  | "petualangan";

export default function WisataScreen() {
  const { likes, bookmarks, toggleLike, toggleBookmark } = useLikeBookmark();

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>("all");

  const totalWisata = DATA.reduce(
    (sum, section) => sum + section.data.length,
    0
  );

  // REKOMENDASI: item yang sudah di-like atau di-bookmark
  const recommendedItems = useMemo(() => {
    const collected: any[] = [];

    DATA.forEach((section) => {
      section.data.forEach((item) => {
        if (likes[item.id] || bookmarks[item.id]) {
          collected.push(item);
        }
      });
    });

    // unik berdasarkan id
    const uniqueMap = new Map<string, any>();
    collected.forEach((item) => {
      if (!uniqueMap.has(item.id)) {
        uniqueMap.set(item.id, item);
      }
    });

    // ambil maksimal 5, dan tambahkan _key khusus untuk menghindari duplikasi key
    return Array.from(uniqueMap.values())
      .slice(0, 5)
      .map((item) => ({
        ...item,
        _key: `${item.id}-rec`,
      }));
  }, [likes, bookmarks]);

  // FILTER: kategori + search
  const filteredSections = useMemo(() => {
    // Filter kategori dulu
    let baseSections = DATA;

    if (selectedCategory !== "all") {
      baseSections = DATA.filter((section) => {
        switch (selectedCategory) {
          case "alam":
            return section.title.includes("Wisata Alam");
          case "sejarah":
            return section.title.includes("Wisata Sejarah");
          case "air":
            return section.title.includes("Wisata Air");
          case "edukasi":
            return section.title.includes("Wisata Edukasi");
          case "kuliner":
            return section.title.includes("Wisata Kuliner");
          case "religi":
            return section.title.includes("Wisata Religi");
          case "seni":
            return section.title.includes("Wisata Seni");
          case "petualangan":
            return section.title.includes("Wisata Petualangan");
          default:
            return true;
        }
      });
    }

    // Kalau tidak ada search, langsung kembalikan
    if (!search.trim()) {
      return baseSections;
    }

    // Kalau ada search, filter berdasarkan nama / deskripsi
    const keyword = search.toLowerCase();

    const searched = baseSections
      .map((section) => {
        const filteredData = section.data.filter(
          (item) =>
            item.name.toLowerCase().includes(keyword) ||
            item.desc.toLowerCase().includes(keyword)
        );
        return { ...section, data: filteredData };
      })
      .filter((section) => section.data.length > 0);

    return searched;
  }, [selectedCategory, search]);

  // GABUNGKAN: rekomendasi di atas (kalau ada & tidak sedang search)
  const sectionsForList = useMemo(() => {
    if (!search.trim() && recommendedItems.length > 0) {
      return [
        {
          title: "⭐ Rekomendasi Untukmu",
          data: recommendedItems,
        },
        ...filteredSections,
      ];
    }
    return filteredSections;
  }, [filteredSections, recommendedItems, search]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#6366f1" />

      {/* HEADER + SEARCH + CATEGORY CHIPS */}
      <View style={styles.headerContainer}>
        <Text style={styles.mainTitle}>✨ Wisata Klaten</Text>
        <Text style={styles.subtitle}>
          Jelajahi keindahan Klaten ({totalWisata} destinasi)
        </Text>

        {/* SEARCH BAR */}
        <View style={styles.searchWrapper}>
          <FontAwesome
            name="search"
            size={16}
            color="#9ca3af"
            style={{ marginRight: 8 }}
          />
          <TextInput
            placeholder="Cari wisata, misal: candi, umbul, sate..."
            placeholderTextColor="#9ca3af"
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* CATEGORY CHIPS */}
        <View style={styles.categoryRow}>
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.categoryChip,
                  active && styles.categoryChipActive,
                ]}
                onPress={() => setSelectedCategory(cat.id as CategoryId)}
              >
                <Text
                  style={[
                    styles.categoryChipText,
                    active && styles.categoryChipTextActive,
                  ]}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <SectionList
        sections={sectionsForList}
        keyExtractor={(item: any, index) =>
          item._key ?? item.id ?? item.name + index
        }
        renderItem={({ item }) => {
          const isLiked = !!likes[item.id];
          const isBookmarked = !!bookmarks[item.id];

          return (
            <View style={styles.item}>
              <View style={styles.itemHeader}>
                {/* NAMA + BADGE */}
                <View style={{ flex: 1, paddingRight: 8 }}>
                  <Text style={styles.title}>{item.name}</Text>

                  <View style={styles.badgeRow}>
                    {isLiked && (
                      <View style={[styles.badge, styles.badgeLove]}>
                        <Text style={styles.badgeText}>Favorit</Text>
                      </View>
                    )}
                    {isBookmarked && (
                      <View style={[styles.badge, styles.badgeBookmark]}>
                        <Text style={styles.badgeText}>Tersimpan</Text>
                      </View>
                    )}
                  </View>
                </View>

                {/* ICON LOVE & BOOKMARK */}
                <View style={styles.iconRow}>
                  <TouchableOpacity
                    onPress={() => toggleLike(item.id)}
                    style={styles.iconButton}
                  >
                    <FontAwesome
                      name="heart"
                      size={20}
                      color={isLiked ? "red" : "#9ca3af"}
                    />
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => toggleBookmark(item.id)}
                    style={styles.iconButton}
                  >
                    <FontAwesome
                      name="bookmark"
                      size={20}
                      color={isBookmarked ? "#facc15" : "#9ca3af"}
                    />
                  </TouchableOpacity>
                </View>
              </View>

              <Text style={styles.desc}>{item.desc}</Text>

              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={styles.detailsBtn}
                  onPress={() =>
                    router.push({
                      pathname: "/explore",
                      params: { id: item.id },
                    })
                  }
                >
                  <Text style={styles.detailsText}>Details</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeaderContainer}>
            <Text style={styles.header}>{section.title}</Text>
          </View>
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f4ff" },

  headerContainer: {
    backgroundColor: "#6366f1",
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 16,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  mainTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 6,
  },
  subtitle: { fontSize: 15, color: "#e0e7ff" },

  searchWrapper: {
    marginTop: 14,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(15,23,42,0.12)",
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  searchInput: {
    flex: 1,
    color: "#e5e7eb",
    fontSize: 14,
  },

  categoryRow: {
    marginTop: 12,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "rgba(191,219,254,0.8)",
    backgroundColor: "rgba(15,23,42,0.05)",
  },
  categoryChipActive: {
    backgroundColor: "#facc15",
    borderColor: "#facc15",
  },
  categoryChipText: {
    fontSize: 12,
    color: "#e5e7eb",
  },
  categoryChipTextActive: {
    color: "#1e293b",
    fontWeight: "700",
  },

  listContent: { paddingBottom: 20, paddingTop: 12 },

  sectionHeaderContainer: {
    paddingTop: 16,
    paddingBottom: 8,
    paddingHorizontal: 16,
  },
  header: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1e293b",
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: "#ffffff",
    borderRadius: 16,
    borderLeftWidth: 5,
    borderLeftColor: "#8b5cf6",
    elevation: 3,
  },

  item: {
    backgroundColor: "#ffffff",
    padding: 18,
    marginVertical: 6,
    marginHorizontal: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e0e7ff",
    elevation: 3,
  },
  itemHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 10,
    paddingBottom: 10,
    borderBottomWidth: 2,
    borderBottomColor: "#f0f4ff",
  },
  title: {
    fontSize: 17,
    fontWeight: "700",
    color: "#1e293b",
    flexShrink: 1,
  },

  badgeRow: {
    flexDirection: "row",
    marginTop: 4,
    flexWrap: "wrap",
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
    marginRight: 6,
  },
  badgeLove: {
    backgroundColor: "#fee2e2",
  },
  badgeBookmark: {
    backgroundColor: "#fef3c7",
  },
  badgeText: {
    fontSize: 11,
    color: "#b91c1c",
  },

  iconRow: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 8,
  },
  iconButton: {
    marginLeft: 10,
  },

  desc: { fontSize: 14, color: "#64748b", lineHeight: 22 },

  buttonRow: {
    flexDirection: "row",
    marginTop: 16,
    justifyContent: "flex-end",
  },
  detailsBtn: {
    backgroundColor: "#dbeafe",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginRight: 10,
  },
  detailsText: { color: "#1d4ed8", fontWeight: "600" },
});
