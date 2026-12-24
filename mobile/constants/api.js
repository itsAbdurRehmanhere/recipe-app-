import Constants from "expo-constants";
import { Platform } from "react-native";

const API_PORT = 5001;

// On a phone or emulator, "localhost" is the device itself, not your PC.
// In development, reuse the IP the app already loads its bundle from.
const getDevHost = () => {
  const host = Constants.expoConfig?.hostUri?.split(":")[0] || "localhost";
  const isLoopback = host === "localhost" || host === "127.0.0.1";
  // 10.0.2.2 is how the Android emulator reaches the PC's localhost
  return isLoopback && Platform.OS === "android" ? "10.0.2.2" : host;
};

// Set EXPO_PUBLIC_API_URL (e.g. https://my-api.com/api) for production builds.
export const API_URL =
  process.env.EXPO_PUBLIC_API_URL || `http://${getDevHost()}:${API_PORT}/api`;
