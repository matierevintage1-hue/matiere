import * as Location from 'expo-location';
import { isEn, tr } from '@/i18n';
import { Platform } from 'react-native';
import type { SavedLocation } from '@/models/types';

export type LocationResult = { ok: true; location: SavedLocation } | { ok: false; error: string };

/** يطلب الإذن ويحدد الموقع الحالي، مع اسم المدينة إن أمكن (على الجهاز) */
export async function locateMe(): Promise<LocationResult> {
  try {
    const perm = await Location.requestForegroundPermissionsAsync();
    if (!perm.granted) return { ok: false, error: tr('لم يُسمح بالوصول للموقع. تقدر تفعّله من إعدادات الجهاز.', 'Location access was not allowed. You can enable it in your device settings.') };
    const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
    const { latitude, longitude } = pos.coords;
    let label: string | undefined;
    if (Platform.OS !== 'web') {
      try {
        const [place] = await Location.reverseGeocodeAsync({ latitude, longitude });
        label = place?.city ?? place?.subregion ?? place?.region ?? undefined;
      } catch {}
    }
    return { ok: true, location: { latitude, longitude, label: label ?? `${latitude.toFixed(2)}${tr('، ', ', ')}${longitude.toFixed(2)}` } };
  } catch {
    return { ok: false, error: tr('تعذّر تحديد الموقع. حاول مرة ثانية.', 'Could not get your location. Please try again.') };
  }
}

export function distanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const r = Math.PI / 180;
  const dLat = (lat2 - lat1) * r;
  const dLon = (lon2 - lon1) * r;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.sin(dLon / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(a));
}

export const KAABA = { latitude: 21.4225, longitude: 39.8262 };
