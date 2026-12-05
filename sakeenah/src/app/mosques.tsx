import React, { useState } from 'react';
import { ActivityIndicator, Linking, Platform, View } from 'react-native';
import { Icon } from '@/components/Icon';
import { AppText, Button, Card, PressableScale, Row, Screen, Segmented } from '@/components/ui';
import { OVERPASS_ENDPOINTS } from '@/config';
import { distanceKm, locateMe } from '@/lib/location';
import { useStore } from '@/storage/store';
import { space, useTheme } from '@/theme';

interface Mosque {
  id: string;
  name: string;
  lat: number;
  lon: number;
  km: number;
}

type OverpassEl = { id: number; type: string; lat?: number; lon?: number; center?: { lat: number; lon: number }; tags?: Record<string, string> };

async function fetchMosques(lat: number, lon: number, radiusM: number): Promise<Mosque[]> {
  // نقرّب الإحداثيات (~١٠٠ م) حفاظًا على الخصوصية
  const la = lat.toFixed(3);
  const lo = lon.toFixed(3);
  const q = `[out:json][timeout:20];(nwr["amenity"="place_of_worship"]["religion"="muslim"](around:${radiusM},${la},${lo}););out center 60;`;
  let lastErr: unknown;
  for (const url of OVERPASS_ENDPOINTS) {
    try {
      const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'data=' + encodeURIComponent(q) });
      if (!res.ok) throw new Error(String(res.status));
      const json = (await res.json()) as { elements: OverpassEl[] };
      return json.elements
        .map(e => {
          const p = e.center ?? (e.lat != null && e.lon != null ? { lat: e.lat, lon: e.lon } : null);
          if (!p) return null;
          const name = e.tags?.['name:ar'] ?? e.tags?.name ?? 'مسجد';
          return { id: `${e.type}${e.id}`, name, lat: p.lat, lon: p.lon, km: distanceKm(lat, lon, p.lat, p.lon) };
        })
        .filter((m): m is Mosque => !!m)
        .sort((a, b) => a.km - b.km);
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr;
}

function openDirections(m: Mosque) {
  const label = encodeURIComponent(m.name);
  const url =
    Platform.OS === 'ios'
      ? `maps://?daddr=${m.lat},${m.lon}&q=${label}&dirflg=w`
      : Platform.OS === 'android'
        ? `geo:${m.lat},${m.lon}?q=${m.lat},${m.lon}(${label})`
        : `https://www.google.com/maps/dir/?api=1&destination=${m.lat},${m.lon}`;
  Linking.openURL(url).catch(() => Linking.openURL(`https://www.google.com/maps/dir/?api=1&destination=${m.lat},${m.lon}`));
}

function distLabel(km: number) {
  if (km < 1) return `${Math.round(km * 1000)} م · ${Math.max(1, Math.round((km * 1000) / 80))} د مشيًا`;
  return `${km.toFixed(1)} كم`;
}

export default function MosquesScreen() {
  const t = useTheme();
  const { updateSettings } = useStore();
  const [radius, setRadius] = useState<'1500' | '3000' | '6000'>('3000');
  const [state, setState] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [msg, setMsg] = useState('');
  const [list, setList] = useState<Mosque[]>([]);

  const search = async () => {
    setState('loading');
    const r = await locateMe();
    if (!r.ok) {
      setMsg(r.error);
      return setState('error');
    }
    updateSettings({ location: r.location });
    try {
      setList(await fetchMosques(r.location.latitude, r.location.longitude, Number(radius)));
      setState('done');
    } catch {
      setMsg('تعذّر الاتصال بخدمة الخرائط. تأكد من الإنترنت وحاول مرة ثانية.');
      setState('error');
    }
  };

  return (
    <Screen title="المساجد القريبة" back>
      <Segmented
        options={[{ value: '1500', label: '١٫٥ كم' }, { value: '3000', label: '٣ كم' }, { value: '6000', label: '٦ كم' }]}
        value={radius}
        onChange={setRadius}
      />
      <Button title={state === 'done' ? 'تحديث' : 'ابحث حولي'} icon="location" onPress={search} disabled={state === 'loading'} style={{ marginTop: space.md }} />
      <AppText variant="caption" center style={{ marginTop: space.sm, marginBottom: space.lg }}>
        عند البحث يُرسل موقعك التقريبي إلى OpenStreetMap فقط لجلب المساجد، ولا يُحفظ عندهم ولا عندنا.
      </AppText>

      {state === 'loading' ? <ActivityIndicator color={t.primary} style={{ marginTop: space.xl }} /> : null}
      {state === 'error' ? <Card><AppText variant="caption">{msg}</AppText></Card> : null}
      {state === 'done' && list.length === 0 ? (
        <Card><AppText variant="caption">ما لقينا مساجد مسجّلة في الخريطة ضمن هذا النطاق. جرّب نطاق أوسع.</AppText></Card>
      ) : null}

      <View style={{ gap: space.sm }}>
        {list.map(m => (
          <PressableScale key={m.id} onPress={() => openDirections(m)} accessibilityRole="button" accessibilityLabel={`${m.name}، ${distLabel(m.km)}، اضغط للاتجاهات`}>
            <Card>
              <Row gap={space.md}>
                <View style={{ width: 42, height: 42, borderRadius: 12, backgroundColor: t.primarySoft, alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name="mosque" color={t.primary} />
                </View>
                <View style={{ flex: 1 }}>
                  <AppText variant="label" numberOfLines={1}>{m.name}</AppText>
                  <AppText variant="caption">{distLabel(m.km)}</AppText>
                </View>
                <AppText variant="caption" color={t.primary}>الاتجاهات</AppText>
              </Row>
            </Card>
          </PressableScale>
        ))}
      </View>
      {state === 'done' && list.length ? <AppText variant="caption" center style={{ marginTop: space.md }}>بيانات الخرائط © مساهمو OpenStreetMap</AppText> : null}
    </Screen>
  );
}
