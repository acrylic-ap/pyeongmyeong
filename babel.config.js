module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }], // NativeWind v4 연동 설정
    ],
    plugins: [
      "react-native-reanimated/plugin", // Reanimated 플러그인은 항상 마지막에 위치해야 합니다.
    ],
  };
};
