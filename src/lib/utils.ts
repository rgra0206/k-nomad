import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { Region } from "@/types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getRegionEmoji(regionDetail: Region): string {
  switch (regionDetail) {
    case "제주도": return "🌊"
    case "강원도": return "🏔️"
    case "경상도": return "🌃"
    case "전라도": return "🏛️"
    default:       return "🏙️"
  }
}
