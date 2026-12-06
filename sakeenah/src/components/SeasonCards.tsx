import { router } from 'expo-router';
import React from 'react';
import { View } from 'react-native';
import { tr } from '@/i18n';
import { durationText, formatTime } from '@/lib/dates';
import { useTodayPrayerTimes } from '@/lib/hooks';
import { fastLabel, fastVirtue, isFriday, isRamadan, sunnahFast, tomorrow } from '@/lib/seasons';
import { useStore, useToday } from '@/storage/store';
import { space, useTheme } from '@/theme';
import { Icon } from './Icon';
import { AppText, Button, Card, Row } from './ui';
import { Toggle } from './Toggle';

/** بطاقات المواسم في شاشة اليوم: رمضان، صيام النوافل، يوم الجمعة */
export function SeasonCards() {
  const t = useTheme();
  const { settings, updateSettings } = useStore();
  const { day, update } = useToday();
  const { times, now } = useTodayPrayerTimes();

  const ramadan = isRamadan(now, settings);
  const fastToday = sunnahFast(now, settings);
  const fastTomorrow = now >= times.asr ? sunnahFast(tomorrow(now), settings) : null;
  const friday = isFriday(now);
  if (!ramadan && !fastToday && !fastTomorrow && !friday) return null;

  const check = (label: string, value: boolean, onChange: (v: boolean) => void) => (
    <Row style={{ justifyContent: 'space-between', marginTop: space.sm }}>
      <AppText variant="label">{label}</AppText>
      <Toggle label={label} value={value} onChange={onChange} />
    </Row>
  );

  return (
    <View style={{ gap: space.sm, marginBottom: space.lg }}>
      {ramadan ? (
        <Card tone="primary">
          <Row>
            <Icon name="moon" color={t.primary} />
            <AppText variant="heading" style={{ flex: 1 }}>{tr('رمضان مبارك', 'Ramadan Mubarak')}</AppText>
          </Row>
          <AppText style={{ marginTop: space.xs }}>
            {now < times.fajr
              ? tr(`السحور ينتهي بعد ${durationText(times.fajr.getTime() - now.getTime())} · الفجر ${formatTime(times.fajr)}`, `Suhoor ends in ${durationText(times.fajr.getTime() - now.getTime())} · Fajr ${formatTime(times.fajr)}`)
              : now < times.maghrib
                ? tr(`الإفطار بعد ${durationText(times.maghrib.getTime() - now.getTime())} · المغرب ${formatTime(times.maghrib)}`, `Iftar in ${durationText(times.maghrib.getTime() - now.getTime())} · Maghrib ${formatTime(times.maghrib)}`)
                : tr('تقبّل الله صيامك وقيامك', 'May Allah accept your fasting and prayers')}
          </AppText>
          {check(tr('صمت اليوم', 'I fasted today'), !!day.fasted, v => update({ fasted: v }))}
          {check(tr('صليت التراويح', 'I prayed Taraweeh'), !!day.taraweeh, v => update({ taraweeh: v }))}
          {settings.quranGoalPages < 20 ? (
            <Button kind="ghost" title={tr('اجعل وردك جزءًا يوميًا (ختمة رمضان)', 'Set wird to 1 juz a day (Ramadan khatma)')} onPress={() => updateSettings({ quranGoalPages: 20 })} style={{ marginTop: space.xs, paddingVertical: 6 }} />
          ) : null}
        </Card>
      ) : null}

      {fastToday ? (
        <Card tone="sand">
          <Row>
            <Icon name="sun" color={t.sand} />
            <AppText variant="label" style={{ flex: 1 }}>{tr('اليوم: ', 'Today: ')}{fastLabel(fastToday)}</AppText>
          </Row>
          <AppText variant="caption" style={{ marginTop: 4 }}>{fastVirtue(fastToday)}</AppText>
          {check(tr('صائم اليوم', 'Fasting today'), !!day.fasted, v => update({ fasted: v }))}
        </Card>
      ) : null}

      {fastTomorrow ? (
        <Card tone="sand">
          <Row>
            <Icon name="moon" color={t.sand} />
            <AppText variant="label" style={{ flex: 1 }}>{tr('غدًا: ', 'Tomorrow: ')}{fastLabel(fastTomorrow)}</AppText>
          </Row>
          <AppText variant="caption" style={{ marginTop: 4 }}>{fastVirtue(fastTomorrow)}</AppText>
          <AppText variant="caption" color={t.sand} style={{ marginTop: 4 }}>{tr('انوِ الصيام من الليلة', 'Make your intention tonight')}</AppText>
        </Card>
      ) : null}

      {friday ? (
        <Card tone="primary">
          <Row>
            <Icon name="mosque" color={t.primary} />
            <View style={{ flex: 1 }}>
              <AppText variant="label">{tr('جمعة مباركة', 'Jumu‘ah Mubarak')}</AppText>
              <AppText variant="caption">{tr('سورة الكهف، والإكثار من الصلاة على النبي ﷺ، وساعة الإجابة', 'Surah Al-Kahf, abundant blessings on the Prophet ﷺ, and the hour of answered prayer')}</AppText>
            </View>
          </Row>
          {check(tr('قرأت سورة الكهف', 'I read Surah Al-Kahf'), !!day.kahf, v => update({ kahf: v }))}
          {!day.kahf ? (
            <Button kind="soft" title={tr('اقرأ سورة الكهف', 'Read Surah Al-Kahf')} onPress={() => router.push({ pathname: '/surah/[id]', params: { id: '18' } })} style={{ marginTop: space.sm }} />
          ) : null}
        </Card>
      ) : null}
    </View>
  );
}
