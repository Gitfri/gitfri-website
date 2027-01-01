import { Image, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Today() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#ffffff" }}>
      <View style={{ padding: 20, gap: 16 }}>
        <Text style={{ fontSize: 44, fontWeight: "700", letterSpacing: -2, color: "#111111" }}>Monday</Text>
        <Text style={{ fontSize: 17, color: "#6b6b66" }}>Three things, then lunch.</Text>
        <Image source={{ uri: "http://127.0.0.1:8123/img/mw-day.webp" }} style={{ width: "100%", height: 340, borderRadius: 24 }} />
        <View style={{ backgroundColor: "#111111", borderRadius: 999, padding: 18, alignItems: "center" }}>
          <Text style={{ color: "#ffffff", fontSize: 17, fontWeight: "600" }}>Start the day</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
