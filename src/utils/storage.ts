const PREFIX = 'oddbox_v1_';

export function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // Ignore quota errors
  }
}

export interface SavedPhonePart {
  uid: string;
  partId: string;
  side: 'back' | 'front';
  x: number; // % relative to phone body width
  y: number; // % relative to phone body height
  scale: number;
  rotate: number;
  tint: string;
}

export interface SavedSamsungDesign {
  name: string;
  modelId: string;
  bodyColor: string;
  wallpaperId: string;
  customWallpaperUrl?: string | null;
  parts: SavedPhonePart[];
  totalPrice: number;
  weightGrams: number;
  batteryMah: number;
  cameraMp: number;
  durabilityScore: number;
  savedAt: number;
}

export const SAMSUNG_STORAGE_KEY = 'samsung_design';
