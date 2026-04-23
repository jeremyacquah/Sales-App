import "react-native-gesture-handler";
import React from "react";
import { StatusBar } from "expo-status-bar";
import RootNavigator from "./src/navigation/RootNavigator";

export default function App() {
  return (
    <>
      <StatusBar style="light" />
      <RootNavigator />
    </>
  );
}

// src/navigation/RootNavigator.tsx
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MainTabs from "./BottomTabs";

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Main" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// filepath: /Users/inkhaus/Desktop/sales app/sales-tracking-mobile/src/navigation/BottomTabs.tsx
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screens/HomeScreen";
import LeadsScreen from "../screens/LeadsScreen";
import SalesScreen from "../screens/SalesScreen";
import SettingsScreen from "../screens/SettingsScreen";

const Tab = createBottomTabNavigator();

export default function MainTabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Leads" component={LeadsScreen} />
      <Tab.Screen name="Sales" component={SalesScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

// filepath: /Users/inkhaus/Desktop/sales app/sales-tracking-mobile/src/screens/HomeScreen.tsx
import React, { useMemo, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Modal,
  FlatList,
  Pressable,
} from "react-native";
import useSales from "../hooks/useSales";

export default function HomeScreen() {
  const { data, loading, refresh } = useSales();
  const [activePeriod, setActivePeriod] = useState<"Today" | "Week" | "Month">(
    "Week",
  );
  const [showAllModal, setShowAllModal] = useState(false);

  const periodRevenue = data?.periodRevenue ?? { Today: 0, Week: 0, Month: 0 };
  const periodGrowth = data?.periodGrowth ?? { Today: "", Week: "", Month: "" };
  const salesByPeriod = data?.salesByPeriod ?? {
    Today: [],
    Week: [],
    Month: [],
  };
  const summaryStats = data?.summaryStats ?? [];

  const activeSales = useMemo(
    () => salesByPeriod[activePeriod] ?? [],
    [salesByPeriod, activePeriod],
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.title}>Sales Dashboard</Text>
            <Text style={styles.subtitle}>Track performance in real time</Text>
          </View>
          <TouchableOpacity
            accessibilityLabel="Open profile"
            style={styles.avatarButton}
          >
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>JD</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Total Revenue</Text>
          <Text style={styles.revenueValue}>
            ${periodRevenue[activePeriod].toLocaleString()}
          </Text>
          <Text style={styles.growthText}>
            {periodGrowth[activePeriod]} vs last period
          </Text>

          <View style={styles.segmentRow}>
            {(["Today", "Week", "Month"] as const).map((period) => (
              <TouchableOpacity
                key={period}
                style={[
                  styles.segmentButton,
                  activePeriod === period && styles.segmentButtonActive,
                ]}
                onPress={() => setActivePeriod(period)}
              >
                <Text
                  style={[
                    styles.segmentButtonText,
                    activePeriod === period && styles.segmentButtonTextActive,
                  ]}
                >
                  {period}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.statsRow}>
          {summaryStats.map((stat: any) => (
            <View key={stat.label} style={styles.statCard}>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.listCard}>
          <View style={styles.listHeaderRow}>
            <Text style={styles.listTitle}>Recent Sales</Text>
            <TouchableOpacity onPress={() => setShowAllModal(true)}>
              <Text style={styles.linkText}>See all</Text>
            </TouchableOpacity>
          </View>

          {activeSales.map((sale: any) => (
            <View key={sale.id} style={styles.saleRow}>
              <View style={styles.dot} />
              <View style={styles.saleMeta}>
                <Text style={styles.saleCustomer}>{sale.customer}</Text>
                <Text style={styles.saleProduct}>{sale.product}</Text>
              </View>
              <View style={styles.saleAmountWrap}>
                <Text style={styles.saleAmount}>
                  ${sale.amount.toLocaleString()}
                </Text>
                <Text style={styles.saleDate}>{sale.dateLabel}</Text>
              </View>
            </View>
          ))}
        </View>

        <Modal
          visible={showAllModal}
          animationType="slide"
          onRequestClose={() => setShowAllModal(false)}
        >
          <SafeAreaView style={styles.modalContent}>
            <View style={styles.listHeaderRow}>
              <Text style={styles.listTitle}>All {activePeriod} Sales</Text>
              <Pressable
                onPress={() => setShowAllModal(false)}
                style={styles.modalClose}
              >
                <Text style={styles.modalCloseText}>Close</Text>
              </Pressable>
            </View>
            <FlatList
              data={activeSales}
              keyExtractor={(s: any) => s.id}
              renderItem={({ item }: any) => (
                <View style={styles.modalItem}>
                  <Text style={styles.saleCustomer}>{item.customer}</Text>
                  <Text style={styles.saleProduct}>{item.product}</Text>
                  <Text style={styles.saleAmount}>
                    ${item.amount.toLocaleString()}
                  </Text>
                </View>
              )}
            />
          </SafeAreaView>
        </Modal>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#0C1226" },
  container: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
    gap: 18,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: { color: "#FFFFFF", fontSize: 26, fontWeight: "700" },
  subtitle: { color: "#9AA4C7", marginTop: 4, fontSize: 14 },
  avatarButton: { borderRadius: 24 },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#1F2A4A",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: "#E7ECFF", fontWeight: "600" },
  card: { backgroundColor: "#1B2550", borderRadius: 20, padding: 18 },
  cardLabel: { color: "#B4BDE1", fontSize: 14 },
  revenueValue: {
    color: "#FFFFFF",
    fontSize: 36,
    fontWeight: "700",
    marginTop: 6,
  },
  growthText: { color: "#5BE49B", marginTop: 6, fontWeight: "600" },
  segmentRow: {
    flexDirection: "row",
    backgroundColor: "#101A3B",
    borderRadius: 14,
    marginTop: 14,
    padding: 4,
    gap: 6,
  },
  segmentButton: {
    flex: 1,
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
  },
  segmentButtonActive: { backgroundColor: "#4C7CFF" },
  segmentButtonText: { color: "#9AA4C7", fontWeight: "600" },
  segmentButtonTextActive: { color: "#FFFFFF" },
  statsRow: { flexDirection: "row", gap: 10 },
  statCard: {
    flex: 1,
    backgroundColor: "#151F42",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
  },
  statValue: { color: "#FFFFFF", fontSize: 18, fontWeight: "700" },
  statLabel: { color: "#99A6D3", marginTop: 4 },
  listCard: {
    backgroundColor: "#151F42",
    borderRadius: 16,
    padding: 16,
    gap: 14,
  },
  listHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  listTitle: { color: "#FFFFFF", fontSize: 18, fontWeight: "700" },
  linkText: { color: "#7CA3FF", fontWeight: "600" },
  saleRow: { flexDirection: "row", alignItems: "center" },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#4C7CFF",
    marginRight: 10,
  },
  saleMeta: { flex: 1 },
  saleCustomer: { color: "#E8EEFF", fontWeight: "600" },
  saleProduct: { color: "#98A4C8", marginTop: 2, fontSize: 12 },
  saleAmountWrap: { alignItems: "flex-end" },
  saleAmount: { color: "#FFFFFF", fontWeight: "700" },
  saleDate: { color: "#98A4C8", marginTop: 2, fontSize: 12 },
  modalContent: { flex: 1, backgroundColor: "#0C1226", padding: 16 },
  modalItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#1B2550",
  },
  modalClose: { padding: 8 },
  modalCloseText: { color: "#7CA3FF", fontWeight: "600" },
});

// filepath: /Users/inkhaus/Desktop/sales app/sales-tracking-mobile/src/screens/LeadsScreen.tsx
import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function LeadsScreen() {
  return (
    <View style={styles.center}>
      <Text style={styles.text}>Leads — Placeholder</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0C1226",
  },
  text: { color: "#AAB6DD" },
});

// filepath: /Users/inkhaus/Desktop/sales app/sales-tracking-mobile/src/screens/SalesScreen.tsx
import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function SalesScreen() {
  return (
    <View style={styles.center}>
      <Text style={styles.text}>Sales — Placeholder</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0C1226",
  },
  text: { color: "#AAB6DD" },
});

// filepath: /Users/inkhaus/Desktop/sales app/sales-tracking-mobile/src/screens/SettingsScreen.tsx
import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function SettingsScreen() {
  return (
    <View style={styles.center}>
      <Text style={styles.text}>Settings — Placeholder</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0C1226",
  },
  text: { color: "#AAB6DD" },
});

// filepath: /Users/inkhaus/Desktop/sales app/sales-tracking-mobile/src/api/salesClient.ts
// simple fake API returning the app's static data (simulate network)
export async function fetchSalesData() {
  return new Promise<any>((resolve) => {
    setTimeout(() => {
      const periodRevenue = { Today: 3240, Week: 18690, Month: 74200 };
      const periodGrowth = { Today: "+12%", Week: "+18%", Month: "+24%" };
      const salesByPeriod = {
        Today: [
          {
            id: "1",
            customer: "Bright Mart",
            product: "Premium Package",
            amount: 540,
            dateLabel: "09:45",
          },
          {
            id: "2",
            customer: "Ocean Retail",
            product: "Starter Plan",
            amount: 320,
            dateLabel: "11:10",
          },
          {
            id: "3",
            customer: "Nexa Stores",
            product: "Add-on License",
            amount: 260,
            dateLabel: "13:30",
          },
        ],
        Week: [
          {
            id: "4",
            customer: "Bluegate Ltd",
            product: "Enterprise Plan",
            amount: 4500,
            dateLabel: "Mon",
          },
          {
            id: "5",
            customer: "Apex Logistics",
            product: "Premium Package",
            amount: 3200,
            dateLabel: "Wed",
          },
          {
            id: "6",
            customer: "Urban Picks",
            product: "Starter Plan",
            amount: 1780,
            dateLabel: "Fri",
          },
        ],
        Month: [
          {
            id: "7",
            customer: "Nova Group",
            product: "Enterprise Plan",
            amount: 19800,
            dateLabel: "Week 1",
          },
          {
            id: "8",
            customer: "Prime Market",
            product: "Premium Package",
            amount: 12400,
            dateLabel: "Week 2",
          },
          {
            id: "9",
            customer: "Horizon Shop",
            product: "Starter Plan",
            amount: 7600,
            dateLabel: "Week 3",
          },
        ],
      };
      const summaryStats = [
        { label: "Invoices", value: "128" },
        { label: "Customers", value: "47" },
        { label: "Conversion", value: "68%" },
      ];
      resolve({ periodRevenue, periodGrowth, salesByPeriod, summaryStats });
    }, 400);
  });
}

// filepath: /Users/inkhaus/Desktop/sales app/sales-tracking-mobile/src/hooks/useSales.ts
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { fetchSalesData } from "../api/salesClient";

const STORAGE_KEY = "sales_data_v1";

export default function useSales() {
  const [data, setData] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const cached = await AsyncStorage.getItem(STORAGE_KEY);
      if (cached) {
        setData(JSON.parse(cached));
      }
      const fresh = await fetchSalesData();
      setData(fresh);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch (e) {
      console.warn("useSales error", e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  return { data, loading, refresh: load };
}
