import { Coordinates, Qibla } from 'adhan';
import { isEn, tr } from '@/i18n';
import * as Location from 'expo-location';
import React, { useEffect, useRef, useState } from 'react';
import { Platform, View } from 'react-native';
import Svg, { Circle, G, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import { AppText, Button, Card, Screen } from '@/components/ui';
import { success } from '@/lib/haptics';
import { distanceKm, KAABA, locateMe } from '@/lib/location';
import { FALLBACK_LOCATION } from '@/lib/prayerTimes';
import { placeLabel } from '@/content/cities';
import { useStore } from '@/storage/store';
import { FONTS, space, useTheme } from '@/theme';

const S = 300;
const MID = S / 2;

export default function QiblaScreen() {
  const t = useTheme();
  const { settings, updateSettings } = useStore();
  const loc = settings.location ?? FALLBACK_LOCATION;
  const qibla = Qibla(new Coordinates(loc.latitude, loc.longitude));
  const km = Math.round(distanceKm(loc.latitude, loc.longitude, KAABA.latitude, KAABA.longitude));
  const [heading, setHeading] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const wasAligned = useRef(false);

  useEffect(() => {
    if (Platform.OS === 'web') return;
    let sub: Location.LocationSubscription | undefined;
    (async () => {
      const perm = await Location.requestForegroundPermissionsAsync();
      if (!perm.granted) return setError(tr('نحتاج إذن الموقع لتشغيل البوصلة.', 'Location permission is needed for the compass.'));
      sub = await Location.watchHeadingAsync(h => setHeading(h.trueHeading >= 0 ? h.trueHeading : h.magHeading));
    })().catch(() => setError(tr('البوصلة غير متوفرة في هذا الجهاز.', 'The compass is not available on this device.')));
    return () => sub?.remove();
  }, []);

  const diff = heading == null ? null : ((qibla - heading + 540) % 360) - 180;
  const aligned = diff != null && Math.abs(diff) < 5;
  useEffect(() => {
    if (aligned && !wasAligned.current) success(settings.haptics);
    wasAligned.current = aligned;
  }, [aligned, settings.haptics]);

  const dialRotation = heading == null ? 0 : -heading;

  return (
    <Screen title={tr('القبلة', 'Qibla')} back contentStyle={{ alignItems: 'center' }}>
      {settings.location ? (
        <AppText variant="caption" center>{placeLabel(loc.label) ?? ''} · {tr(`المسافة إلى مكة ${km.toLocaleString('en')} كم`, `${km.toLocaleString('en')} km to Makkah`)}</AppText>
      ) : (
        <AppText variant="caption" center color={t.sand}>{tr('حدّد موقعك من زر «تحديث موقعي» لتظهر القبلة بدقة', 'Tap “Update my location” for an accurate Qibla')}</AppText>
      )}

      <View style={{ width: S, height: S, marginVertical: space.xl }}>
        <Svg width={S} height={S}>
          <G transform={`rotate(${dialRotation} ${MID} ${MID})`}>
            <Circle cx={MID} cy={MID} r={MID - 6} fill={t.surface} stroke={aligned ? t.primary : t.border} strokeWidth={aligned ? 4 : 1.5} />
            {Array.from({ length: 72 }, (_, i) => (
              <Line
                key={i}
                x1={MID}
                y1={14}
                x2={MID}
                y2={i % 18 === 0 ? 30 : i % 2 === 0 ? 22 : 18}
                stroke={i % 18 === 0 ? t.text : t.muted}
                strokeWidth={i % 18 === 0 ? 2 : 1}
                transform={`rotate(${i * 5} ${MID} ${MID})`}
              />
            ))}
            {([[tr('شمال', 'N'), 0], [tr('شرق', 'E'), 90], [tr('جنوب', 'S'), 180], [tr('غرب', 'W'), 270]] as const).map(([l, a]) => {
              // نص أفقي دائمًا: نحسب موضعه ونلغي دوران القرص عنه
              const rad = (a * Math.PI) / 180;
              const x = MID + Math.sin(rad) * (MID - 52);
              const y = MID - Math.cos(rad) * (MID - 52) + 5;
              return (
                <SvgText key={l} x={x} y={y} fill={a === 0 ? t.sand : t.muted} fontSize={14} fontFamily={FONTS.bold} fontWeight="600" textAnchor="middle" transform={`rotate(${-dialRotation} ${x} ${y - 5})`}>
                  {l}
                </SvgText>
              );
            })}
            {/* اتجاه القبلة */}
            <G transform={`rotate(${qibla} ${MID} ${MID})`}>
              <Line x1={MID} y1={MID} x2={MID} y2={70} stroke={t.primary} strokeWidth={4} strokeLinecap="round" />
              <Rect x={MID - 13} y={50} width={26} height={26} rx={3} fill="#1E1E1E" stroke={t.sand} strokeWidth={2} />
              <Rect x={MID - 13} y={56} width={26} height={4} fill={t.sand} />
            </G>
          </G>
          {/* مؤشر الجهاز الثابت */}
          <Path d={`M${MID} 2 l9 14 h-18 z`} fill={aligned ? t.primary : t.text} />
          <Circle cx={MID} cy={MID} r={7} fill={t.sand} />
        </Svg>
      </View>

      {heading == null ? (
        <Card style={{ alignSelf: 'stretch' }}>
          <AppText center variant="label">{tr(`القبلة على بُعد ${Math.round(qibla)}° من الشمال`, `Qibla is ${Math.round(qibla)}° from north`)}</AppText>
          <AppText center variant="caption">
            {error ?? (Platform.OS === 'web' ? tr('البوصلة تعمل على الجوال فقط.', 'The compass works on phones only.') : tr('جاري تشغيل البوصلة… حرّك جوالك على شكل ٨ للمعايرة.', 'Starting the compass… move your phone in a figure 8 to calibrate.'))}
          </AppText>
        </Card>
      ) : (
        <View style={{ alignItems: 'center' }}>
          <AppText variant="title" color={aligned ? t.primary : t.text}>{aligned ? tr('أنت باتجاه القبلة', 'You are facing the Qibla') : `${Math.abs(Math.round(diff!))}°`}</AppText>
          <AppText variant="caption">{aligned ? tr('تقبّل الله', 'May Allah accept') : diff! > 0 ? tr('استدر يمينًا', 'Turn right') : tr('استدر يسارًا', 'Turn left')}</AppText>
        </View>
      )}

      <Button
        kind="ghost"
        title={tr('تحديث موقعي', 'Update my location')}
        icon="location"
        style={{ marginTop: space.lg }}
        onPress={async () => {
          const r = await locateMe();
          if (r.ok) updateSettings({ location: r.location });
          else setError(r.error);
        }}
      />
      <AppText variant="caption" center style={{ marginTop: space.sm }}>{tr('ضع الجوال مستويًا وبعيدًا عن المعادن والمغناطيس.', 'Hold your phone flat, away from metal and magnets.')}</AppText>
    </Screen>
  );
}
