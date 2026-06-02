import { cn } from "@/lib/utils";
import { ButtonProps } from "@/types/theme";
import React from "react";
import { ActivityIndicator, Pressable, Text } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

// 1. Variant별 순수 배경 스타일 매핑 (active: 제거)
const variantStyles: Record<Required<ButtonProps>["variant"], string> = {
  filled: "bg-black",
  outlined: "border border-gray-300 bg-transparent",
  ghost: "bg-transparent",
};

const textStyles: Record<Required<ButtonProps>["variant"], string> = {
  filled: "text-white", // 검은 배경이므로 텍스트 가독성을 위해 흰색으로 수정 제안드립니다.
  outlined: "text-gray-900 font-medium",
  ghost: "text-gray-700 font-medium",
};

// 2. Size별 고정 스타일 매핑
const sizeStyles: Record<Required<ButtonProps>["size"], string> = {
  sm: "px-3 py-1.5 rounded-md text-sm gap-1",
  md: "px-4 py-2.5 rounded-lg text-base gap-2",
  lg: "px-6 py-3.5 rounded-xl text-lg gap-3",
};

export function Button({
  children,
  variant = "filled",
  size = "md",
  isLoading = false,
  disabled = false,
  className,
  textClassName,
  ...props
}: ButtonProps & React.ComponentProps<typeof Pressable>) {
  // 3. 터치 및 애니메이션 상태 제어권을 Reanimated로 통합
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    // active:bg-gray-x 클래스 대신 오파시티 변화로 고급스러운 누름 효과 처리
    opacity: opacity.value,
  }));

  const handlePressIn = () => {
    if (!disabled && !isLoading) {
      scale.value = withTiming(0.96, { duration: 80 }); // 누를 때 묵직하게 축소
      opacity.value = withTiming(variant === "filled" ? 0.8 : 0.5, {
        duration: 80,
      });
    }
  };

  const handlePressOut = () => {
    scale.value = withTiming(1, { duration: 100 });
    opacity.value = withTiming(1, { duration: 100 });
  };

  const isDisabled = disabled || isLoading;

  return (
    <AnimatedPressable
      style={[animatedStyle]}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={isDisabled}
      className={cn(
        "flex-row items-center justify-center", // transition-all 제거
        variantStyles[variant],
        sizeStyles[size],
        isDisabled && "opacity-40 pointer-events-none", // 상수를 통한 비활성화 처리
        className,
      )}
      {...props}
    >
      {isLoading ? (
        <ActivityIndicator
          color={variant === "filled" ? "#FFFFFF" : "#000000"}
          size="small"
        />
      ) : typeof children === "string" ? (
        <Text className={cn(textStyles[variant], textClassName)}>
          {children}
        </Text>
      ) : (
        children
      )}
    </AnimatedPressable>
  );
}
