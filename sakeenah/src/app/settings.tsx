import React, { useEffect, useState } from 'react';
import { isEn, tr } from '@/i18n';
import { Alert, Platform, Pressable, StyleSheet, View } from 'react-native';
import { Toggle } from '@/components/Toggle';
import { Icon } from '@/components/Icon';
import { AppText, Button, Card, Row, Screen, Section, Segmented, Stepper } from '@/components/ui';
import { INTENTIONS } from '@/content';
import { CITIES, placeLabel } from '@/content/cities';
import { shareBackup } from '@/lib/backup';
import { locateMe } from '@/lib/location';
import { formatMinuteOfDay, formatTime } from '@/lib/dates';
import { useTodayPrayerTimes } from '@/lib/hooks';
import { ensurePermission, notificationsSupported } from '@/lib/notifications';
import { CALC_METHODS, PRAYER_NAMES } from '@/lib/prayerTimes';
import { PRAYER_KEYS, type IntentionId, type ThemePref } from '@/models/types';
import { useStore } from '@/storage/store';
import { radius, space, useTheme } from '@/theme';

const STEP = 15;
const wrapDay = (m: number) => ((m % 1440) + 1440) % 1440;

function confirmAsync(title: string, message: string, okLabel: string): Promise<boolean> {
  if (Platform.OS === 'web') return Promise.resolve(window.confirm(`${title}\n\n${message}`));
  return new Promise(resolve =>
    Alert.alert(title, message, [
      { text: tr('إلغاء', 'Cancel'), style: 'cancel', onPress: () => resolve(false) },
      { text: okLabel, style: 'destructive', onPress: () => resolve(true) },
    ]),
  );
}

export default function SettingsScreen() {
  const t = useTheme();
  const { settings, updateSettings, exportData, deleteAll } = useStore();
  const { times } = useTodayPrayerTimes();
  const [locBusy, setLocBusy] = useState(false);
  const [locError, setLocError] = useState<string | null>(null);
  const [notifGranted, setNotifGranted] = useState<boolean | null>(null);
  const [showMethods, setShowMethods] = useState(false);
  const [showCities, setShowCities] = useState(false);

  useEffect(() => {
    if (notificationsSupported) ensurePermission(false).then(setNotifGranted);
  }, []);

  const useMyLocation = async () => {
    setLocBusy(true);
    setLocError(null);
    const r = await locateMe();
    if (r.ok) updateSettings({ location: r.location });
    else setLocError(r.error);
    setLocBusy(false);
  };

  const setReminder = (id: IntentionId, min: number | null) => {
    const next = { ...settings.intentionReminders };
    if (min == null) delete next[id];
    else next[id] = wrapDay(min);
    updateSettings({ intentionReminders: next });
  };

  const onDelete = async () => {
    const ok = await confirmAsync(
      tr('حذف كل البيانات', 'Delete all data'),
      tr('سيتم حذف كل سجلاتك وإعداداتك من هذا الجهاز نهائيًا. ننصحك بالتصدير أولًا.', 'All your logs and settings will be permanently deleted from this device. We recommend exporting first.'),
      tr('حذف', 'Delete'),
    );
    if (ok) await deleteAll();
  };

  const currentMethod = CALC_METHODS.find(m => m.id === settings.calcMethod)?.label;

  return (
    <Screen title={tr('الإعدادات', 'Settings')} back>

      {/* المواقيت */}
      <Section title={tr('مواقيت الصلاة', 'Prayer times')}>
        <Card style={{ gap: space.md }}>
          <Row style={{ justifyContent: 'space-between' }}>
            <Row>
              <Icon name="location" color={t.primary} />
              <View>
                <AppText variant="label">{placeLabel(settings.location?.label) ?? tr('مكة المكرمة (افتراضي)', 'Makkah (default)')}</AppText>
                <AppText variant="caption">{tr('الحساب يتم على جهازك فقط', 'Calculated on your device only')}</AppText>
              </View>
            </Row>
          </Row>
          <Button kind="soft" title={locBusy ? tr('جاري التحديد…', 'Locating…') : tr('استخدم موقعي الحالي', 'Use my current location')} onPress={useMyLocation} disabled={locBusy} icon="location" />
          {locError ? <AppText variant="caption" color={t.sand}>{locError}</AppText> : null}
          <Button kind="ghost" title={showCities ? tr('إخفاء المدن', 'Hide cities') : tr('أو اختر مدينتك', 'Or choose your city')} onPress={() => setShowCities(v => !v)} style={{ paddingVertical: 6 }} />
          {showCities ? (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
              {CITIES.map(([name, nameEn, latitude, longitude]) => {
                const on = settings.location?.label === name;
                return (
                  <Pressable
                    key={name}
                    accessibilityRole="radio"
                    accessibilityState={{ selected: on }}
                    onPress={() => { updateSettings({ location: { latitude, longitude, label: name } }); setShowCities(false); setLocError(null); }}
                    style={[styles.city, { borderColor: on ? t.primary : t.border, backgroundColor: on ? t.primarySoft : 'transparent' }]}
                  >
                    <AppText variant="caption" color={on ? t.primary : t.text}>{isEn() ? nameEn : name}</AppText>
                  </Pressable>
                );
              })}
            </View>
          ) : null}

          <Pressable onPress={() => setShowMethods(v => !v)} accessibilityRole="button" style={[styles.rowBtn, { borderColor: t.border }]}>
            <View style={{ flex: 1 }}>
              <AppText variant="caption">{tr('طريقة الحساب', 'Calculation method')}</AppText>
              <AppText variant="label">{currentMethod}</AppText>
            </View>
            <View style={{ transform: [{ rotate: showMethods ? '90deg' : '-90deg' }] }}>
              <Icon name="chevron" size={18} color={t.muted} />
            </View>
          </Pressable>
          {showMethods ? (
            <View style={{ gap: 4 }}>
              {CALC_METHODS.map(m => {
                const on = m.id === settings.calcMethod;
                return (
                  <Pressable
                    key={m.id}
                    accessibilityRole="radio"
                    accessibilityState={{ selected: on }}
                    onPress={() => { updateSettings({ calcMethod: m.id }); setShowMethods(false); }}
                    style={[styles.option, { backgroundColor: on ? t.primarySoft : 'transparent' }]}
                  >
                    <AppText variant="body" color={on ? t.primary : t.text} style={{ flex: 1 }}>{m.label}</AppText>
                    {on ? <Icon name="check" size={18} color={t.primary} /> : null}
                  </Pressable>
                );
              })}
            </View>
          ) : null}

          <View>
            <AppText variant="caption" style={{ marginBottom: 6 }}>{tr('وقت العصر', 'Asr time')}</AppText>
            <Segmented
              options={[{ value: 'shafi', label: tr('الجمهور', 'Standard (majority)') }, { value: 'hanafi', label: tr('الحنفي', 'Hanafi') }]}
              value={settings.asrHanafi ? 'hanafi' : 'shafi'}
              onChange={v => updateSettings({ asrHanafi: v === 'hanafi' })}
            />
          </View>

          <Row style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
            {PRAYER_KEYS.map(p => (
              <View key={p} style={{ alignItems: 'center', minWidth: 56 }}>
                <AppText variant="caption">{PRAYER_NAMES[p]}</AppText>
                <AppText variant="label" style={{ fontSize: 13.5 }}>{formatTime(times[p])}</AppText>
              </View>
            ))}
          </Row>
        </Card>
      </Section>

      {/* الإشعارات */}
      <Section title={tr('التنبيهات', 'Notifications')}>
        <Card style={{ gap: space.md }}>
          {!notificationsSupported ? (
            <AppText variant="caption">{tr('التنبيهات تعمل على الجوال فقط (iOS وأندرويد).', 'Notifications work on phones only (iOS and Android).')}</AppText>
          ) : notifGranted === false ? (
            <Button kind="soft" icon="bell" title={tr('فعّل التنبيهات', 'Enable notifications')} onPress={async () => setNotifGranted(await ensurePermission(true))} />
          ) : null}

          <ToggleRow
            title={tr('تنبيه النية', 'Intention reminder')}
            sub={tr(`«وش نيتك اليوم؟» بعد الفجر بـ ${settings.niyyahOffsetMin} دقيقة`, `“What is your intention today?” ${settings.niyyahOffsetMin} min after Fajr`)}
            value={settings.niyyahEnabled}
            onChange={v => updateSettings({ niyyahEnabled: v })}
          />
          {settings.niyyahEnabled ? (
            <Row style={{ justifyContent: 'space-between' }}>
              <AppText variant="caption">{tr('دقائق بعد الفجر', 'Minutes after Fajr')}</AppText>
              <Stepper value={settings.niyyahOffsetMin} min={0} max={180} onChange={v => updateSettings({ niyyahOffsetMin: v })} />
            </Row>
          ) : null}

          <View style={{ height: StyleSheet.hairlineWidth, backgroundColor: t.border }} />

          <ToggleRow
            title={tr('تنبيه الميزان', 'Mizan reminder')}
            sub={settings.mizanMode === 'afterIsha' ? tr(`بعد العشاء بـ ${settings.mizanOffsetMin} دقيقة`, `${settings.mizanOffsetMin} min after Isha`) : tr(`يوميًا الساعة ${formatMinuteOfDay(settings.mizanFixed)}`, `Daily at ${formatMinuteOfDay(settings.mizanFixed)}`)}
            value={settings.mizanEnabled}
            onChange={v => updateSettings({ mizanEnabled: v })}
          />
          {settings.mizanEnabled ? (
            <>
              <Segmented
                options={[{ value: 'afterIsha', label: tr('بعد العشاء', 'After Isha') }, { value: 'fixed', label: tr('وقت ثابت', 'Fixed time') }]}
                value={settings.mizanMode}
                onChange={v => updateSettings({ mizanMode: v as 'afterIsha' | 'fixed' })}
              />
              {settings.mizanMode === 'afterIsha' ? (
                <Row style={{ justifyContent: 'space-between' }}>
                  <AppText variant="caption">{tr('دقائق بعد العشاء', 'Minutes after Isha')}</AppText>
                  <Stepper value={settings.mizanOffsetMin} min={0} max={300} onChange={v => updateSettings({ mizanOffsetMin: v })} />
                </Row>
              ) : (
                <TimeStepper value={settings.mizanFixed} onChange={v => updateSettings({ mizanFixed: v })} />
              )}
            </>
          ) : null}
        </Card>
      </Section>

      {/* تذكير النيات */}
      <Section title={tr('تذكير بالنية (اختياري)', 'Intention reminders (optional)')}>
        <Card style={{ paddingVertical: space.xs }}>
          <AppText variant="caption" style={{ paddingVertical: space.sm }}>{tr('يصلك التذكير فقط في الأيام اللي تختار فيها هذه النية.', 'You are reminded only on days you choose that intention.')}</AppText>
          {INTENTIONS.map((it, i) => {
            const min = settings.intentionReminders[it.id];
            return (
              <View key={it.id} style={{ paddingVertical: space.sm, borderTopWidth: i ? StyleSheet.hairlineWidth : 0, borderColor: t.border, gap: space.sm }}>
                <Row style={{ justifyContent: 'space-between' }}>
                  <Row>
                    <Icon name={it.icon} size={19} color={min != null ? t.primary : t.muted} />
                    <AppText variant="label">{it.title}</AppText>
                  </Row>
                  <Toggle label={it.title} value={min != null} onChange={v => setReminder(it.id, v ? 17 * 60 : null)} />
                </Row>
                {min != null ? <TimeStepper value={min} onChange={v => setReminder(it.id, v)} /> : null}
              </View>
            );
          })}
        </Card>
      </Section>

      {/* الورد */}
      <Section title={tr('ورد القرآن اليومي', 'Daily Quran wird')}>
        <Card>
          <Row style={{ justifyContent: 'space-between' }}>
            <AppText variant="label">{tr('الهدف بالصفحات', 'Goal in pages')}</AppText>
            <Stepper value={settings.quranGoalPages} min={1} max={60} onChange={v => updateSettings({ quranGoalPages: v })} />
          </Row>
        </Card>
      </Section>

      {/* المظهر */}
      <Section title={tr('اللغة والمظهر', 'Language & appearance')}>
        <Card style={{ marginBottom: space.sm }}>
          <ToggleRow title={tr('الاهتزاز', 'Haptics')} sub={tr('عند العدّ في الأذكار والسبحة', 'When counting adhkar and tasbeeh')} value={settings.haptics} onChange={v => updateSettings({ haptics: v })} />
        </Card>
        <AppText variant="caption" style={{ marginBottom: 6 }}>{tr('اللغة', 'Language')}</AppText>
        <Segmented<'ar' | 'en'>
          options={[{ value: 'ar', label: 'العربية' }, { value: 'en', label: 'English' }]}
          value={settings.lang ?? 'ar'}
          onChange={v => updateSettings({ lang: v })}
        />
        <AppText variant="caption" style={{ marginTop: space.md, marginBottom: 6 }}>{tr('المظهر', 'Appearance')}</AppText>
        <Segmented<ThemePref>
          options={[{ value: 'light', label: tr('فاتح', 'Light') }, { value: 'dark', label: tr('داكن', 'Dark') }, { value: 'system', label: tr('تلقائي', 'Auto') }]}
          value={settings.theme}
          onChange={v => updateSettings({ theme: v })}
        />
      </Section>

      {/* البيانات */}
      <Section title={tr('بياناتك', 'Your data')}>
        <Card style={{ gap: space.md }}>
          <AppText variant="caption">{tr('كل بيانات عبادتك محفوظة على هذا الجهاز فقط. لا حسابات، ولا خوادم، ولا تتبّع.', 'All your worship data stays on this device only. No accounts, no servers, no tracking.')}</AppText>
          <Button kind="soft" title={tr('تصدير البيانات (JSON)', 'Export data (JSON)')} onPress={() => shareBackup(exportData())} />
          <Button kind="ghost" title={tr('حذف كل البيانات', 'Delete all data')} onPress={onDelete} />
        </Card>
      </Section>

      <AppText variant="caption" center>{tr('سكينة · الإصدار 1.0', 'Sakeenah · Version 1.0')}</AppText>
    </Screen>
  );
}

function ToggleRow({ title, sub, value, onChange }: { title: string; sub?: string; value: boolean; onChange: (v: boolean) => void }) {
  const t = useTheme();
  return (
    <Row style={{ justifyContent: 'space-between' }}>
      <View style={{ flex: 1 }}>
        <AppText variant="label">{title}</AppText>
        {sub ? <AppText variant="caption">{sub}</AppText> : null}
      </View>
      <Toggle label={title} value={value} onChange={onChange} />
    </Row>
  );
}

/** اختيار وقت بخطوات ربع ساعة — بسيط وسريع */
function TimeStepper({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const t = useTheme();
  const btn = (icon: string, d: number, label: string) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={() => onChange(wrapDay(value + d))}
      style={({ pressed }) => [styles.timeBtn, { backgroundColor: t.surfaceAlt, opacity: pressed ? 0.7 : 1 }]}
    >
      <Icon name={icon} size={16} color={t.text} />
    </Pressable>
  );
  return (
    <Row style={{ justifyContent: 'center' }} gap={space.md}>
      {btn('plus', 60, tr('ساعة للأمام', 'One hour later'))}
      {btn('plus', STEP, tr('ربع ساعة للأمام', '15 minutes later'))}
      <AppText variant="heading" style={{ minWidth: 96 }} center>{formatMinuteOfDay(value)}</AppText>
      {btn('minus', -STEP, tr('ربع ساعة للخلف', '15 minutes earlier'))}
      {btn('minus', -60, tr('ساعة للخلف', 'One hour earlier'))}
    </Row>
  );
}

const styles = StyleSheet.create({
  rowBtn: { flexDirection: 'row', alignItems: 'center', borderTopWidth: StyleSheet.hairlineWidth, borderBottomWidth: StyleSheet.hairlineWidth, paddingVertical: space.sm },
  option: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, paddingHorizontal: space.md, borderRadius: radius.sm },
  city: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: radius.pill, borderWidth: 1 },
  timeBtn: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
});
