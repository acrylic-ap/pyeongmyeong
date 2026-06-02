import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// React Native / Web 환경 모두에서 Tailwind 클래스를 안전하게 병합합니다.
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
