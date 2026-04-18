import { StatusBar } from "expo-status-bar";
import { Video, ResizeMode } from "expo-av";
import { LinearGradient } from "expo-linear-gradient";
import React, { useMemo, useState } from "react";
import {
  Dimensions,
  FlatList,
  ImageBackground,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View
} from "react-native";

import { homeFeed, shortsFeed } from "./src/mock-data";

const { height } = Dimensions.get("window");

type Tab = "home" | "shorts" | "profile";

function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.scrollContent}>
      <LinearGradient colors={["#0f1720", "#22344a"]} style={styles.hero}>
        <Text style={styles.heroEyebrow}>Hybrid ranking</Text>
        <Text style={styles.heroTitle}>Creator video discovery tuned for watch time and engagement.</Text>
        <Text style={styles.heroBody}>
          The mobile MVP mirrors the web platform with long-form discovery, short video swiping, and a
          creator-first analytics posture.
        </Text>
      </LinearGradient>

      {homeFeed.map((item) => (
        <View key={item.id} style={styles.card}>
          <ImageBackground source={{ uri: item.thumbnail }} style={styles.thumbnail} imageStyle={styles.imageRadius} />
          <Text style={styles.cardTitle}>{item.title}</Text>
          <Text style={styles.cardMeta}>
            {item.creator} • {item.views} views
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

function ShortsScreen() {
  const snapHeight = useMemo(() => height - 120, []);

  return (
    <FlatList
      data={shortsFeed}
      keyExtractor={(item) => item.id}
      pagingEnabled
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => (
        <View style={[styles.shortCard, { height: snapHeight }]}>
          <ImageBackground source={{ uri: item.thumbnail }} style={StyleSheet.absoluteFillObject} />
          <Video
            source={{ uri: item.uri }}
            style={StyleSheet.absoluteFillObject}
            shouldPlay
            isLooping
            isMuted
            resizeMode={ResizeMode.COVER}
          />
          <LinearGradient colors={["transparent", "rgba(0,0,0,0.85)"]} style={styles.shortOverlay}>
            <Text style={styles.shortTitle}>{item.title}</Text>
            <Text style={styles.shortMeta}>{item.creator} • rewatch-weighted</Text>
          </LinearGradient>
        </View>
      )}
    />
  );
}

function ProfileScreen() {
  return (
    <View style={styles.profile}>
      <Text style={styles.profileLabel}>Creator dashboard</Text>
      <Text style={styles.profileName}>Aarya Deshmukh</Text>
      <Text style={styles.profileBio}>
        Upload analytics, earnings, and performance breakdowns would surface here for mobile creator ops.
      </Text>
      <View style={styles.metricRow}>
        <View style={styles.metricCard}>
          <Text style={styles.metricValue}>1.7M</Text>
          <Text style={styles.metricLabel}>Views</Text>
        </View>
        <View style={styles.metricCard}>
          <Text style={styles.metricValue}>$6.4K</Text>
          <Text style={styles.metricLabel}>Earnings</Text>
        </View>
      </View>
    </View>
  );
}

export default function App() {
  const [tab, setTab] = useState<Tab>("home");

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Text style={styles.logo}>iTube</Text>
        <Text style={styles.headerCopy}>Mobile creator platform MVP</Text>
      </View>

      <View style={styles.content}>
        {tab === "home" ? <HomeScreen /> : null}
        {tab === "shorts" ? <ShortsScreen /> : null}
        {tab === "profile" ? <ProfileScreen /> : null}
      </View>

      <View style={styles.tabBar}>
        {(["home", "shorts", "profile"] as const).map((item) => (
          <Pressable
            key={item}
            onPress={() => setTab(item)}
            style={[styles.tabButton, tab === item ? styles.tabButtonActive : null]}
          >
            <Text style={[styles.tabText, tab === item ? styles.tabTextActive : null]}>
              {item.toUpperCase()}
            </Text>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4efe4"
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12
  },
  logo: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0f1720"
  },
  headerCopy: {
    marginTop: 4,
    color: "#4b5563"
  },
  content: {
    flex: 1
  },
  scrollContent: {
    padding: 20,
    gap: 16
  },
  hero: {
    borderRadius: 28,
    padding: 24
  },
  heroEyebrow: {
    color: "#f4efe4",
    letterSpacing: 2,
    textTransform: "uppercase",
    fontSize: 12
  },
  heroTitle: {
    marginTop: 12,
    color: "#ffffff",
    fontSize: 30,
    fontWeight: "800",
    lineHeight: 36
  },
  heroBody: {
    marginTop: 12,
    color: "rgba(255,255,255,0.75)",
    fontSize: 15,
    lineHeight: 22
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 28,
    padding: 14
  },
  thumbnail: {
    height: 210,
    marginBottom: 14
  },
  imageRadius: {
    borderRadius: 22
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0f1720"
  },
  cardMeta: {
    marginTop: 8,
    color: "#6b7280"
  },
  shortCard: {
    justifyContent: "flex-end",
    marginHorizontal: 16,
    marginVertical: 10,
    borderRadius: 28,
    overflow: "hidden"
  },
  shortOverlay: {
    padding: 24
  },
  shortTitle: {
    color: "#ffffff",
    fontSize: 34,
    fontWeight: "800"
  },
  shortMeta: {
    marginTop: 8,
    color: "rgba(255,255,255,0.8)"
  },
  profile: {
    padding: 20
  },
  profileLabel: {
    textTransform: "uppercase",
    letterSpacing: 2,
    color: "#6b7280",
    fontSize: 12
  },
  profileName: {
    marginTop: 12,
    fontSize: 34,
    fontWeight: "800",
    color: "#0f1720"
  },
  profileBio: {
    marginTop: 12,
    color: "#4b5563",
    lineHeight: 22
  },
  metricRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 24
  },
  metricCard: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderRadius: 24,
    padding: 18
  },
  metricValue: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0f1720"
  },
  metricLabel: {
    marginTop: 6,
    color: "#6b7280"
  },
  tabBar: {
    flexDirection: "row",
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 18,
    backgroundColor: "rgba(255,255,255,0.75)"
  },
  tabButton: {
    flex: 1,
    alignItems: "center",
    borderRadius: 18,
    paddingVertical: 14,
    backgroundColor: "#ffffff"
  },
  tabButtonActive: {
    backgroundColor: "#0f1720"
  },
  tabText: {
    color: "#6b7280",
    fontWeight: "700",
    fontSize: 12,
    letterSpacing: 1
  },
  tabTextActive: {
    color: "#f4efe4"
  }
});
