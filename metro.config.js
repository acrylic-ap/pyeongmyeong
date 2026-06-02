const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro"); // 만약 NativeWind 내장 유틸을 쓰신다면

const config = getDefaultConfig(__dirname);

// 1. Windows 환경에서 파일 감시자가 터지는 것을 막기 위한 핵심 설정
config.watcher = {
  ...config.watcher,
  // 파일 변경 감지 주기(밀리초)를 살짝 늘려 동시다발적 저장 시 버퍼가 터지는 것을 방지합니다.
  watchman: {
    stableThreshold: 500,
  },
};

// 2. 가상 모듈 및 스타일 변경 시 캐시 충돌 방지
config.resolver.resetCache = true;

module.exports = withNativeWind(config, { input: "./global.css" });
