import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: "#2b6fd6" }}>
      <Tabs.Screen name="index" options={{ title: "Today", tabBarIcon: ({ color }) => <Ionicons name="sunny" size={24} color={color} /> }} />
      <Tabs.Screen name="week" options={{ title: "Week", tabBarIcon: ({ color }) => <Ionicons name="calendar" size={24} color={color} /> }} />
      <Tabs.Screen name="team" options={{ title: "Team", tabBarIcon: ({ color }) => <Ionicons name="people" size={24} color={color} /> }} />
    </Tabs>
  );
}
