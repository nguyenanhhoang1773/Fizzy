import { Image } from "expo-image";
import { Platform, StyleSheet, Text, View } from "react-native";
import { HelloWave } from "@/components/hello-wave";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Link } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
export default function HomeScreen() {
  const { top } = useSafeAreaInsets();
  return (
    <SafeAreaView>
      <View className="">
        <LinearGradient
          style={{
            paddingHorizontal: 10,
            paddingVertical: 10,
            width: 80,
            borderRadius: 16,
            justifyContent: "center",
            alignItems: "center",
          }}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          // Background Linear Gradient
          colors={["#3CFF21", "#CDF546"]}
        >
          <Text className="text-[rgba(0,0,0,0.65)]  text-xl font-semibold">
            Fizzy
          </Text>
        </LinearGradient>
      </View>
    </SafeAreaView>
  );
}
var styles = StyleSheet.create({
  linearGradient: {
    flex: 1,
    paddingLeft: 15,
    paddingRight: 15,
    borderRadius: 5,
  },
  buttonText: {
    fontSize: 18,
    fontFamily: "Gill Sans",
    textAlign: "center",
    margin: 10,
    color: "#ffffff",
    backgroundColor: "transparent",
  },
});
