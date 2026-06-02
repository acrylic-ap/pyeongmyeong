import { useRouter } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { Text } from "react-native";

// 앱이 준비되기 전에 스플래시 스크린이 자동으로 숨겨지는 것을 방지
SplashScreen.preventAutoHideAsync();

export default function App() {
  const router = useRouter();

  return <Text>asdf</Text>;
}
