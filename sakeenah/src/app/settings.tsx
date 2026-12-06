import React, { useEffect, useState } from 'react';
import { Alert, Platform, Pressable, StyleSheet, View } from 'react-native';
import { Toggle } from '@/components/Toggle';
import { Icon } from '@/components/Icon';
import { AppText, Button, Card, Row, Screen, Section, Segmented, Stepper } from '@/components/ui';
import { INTENTIONS } from '@/content';
import { CITIES } from '@/content/cities';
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
      { text: 'إلغاء', style: 'cancel', onPress: () => resolve(false) },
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
    const ok = await confirmAsync('حذف كل البيانات', 'سيتم حذف كل سجلاتك وإعداداتك من هذا الجهاز نهائيًا. ننصحك بالتصدير أولًا.', 'حذف');
    if (ok) await deleteAll();
  };

  const currentMethod = CALC_METHODS.find(m => m.id === settings.calcMethod)?.label;

  return (
    <Screen title="الإعدادات" back>

      {/* المواقيت */}
      <Section title="مواقيت الصلاة">
        <Card style={{ gap: space.md }}>
          <Row style={{ justifyContent: 'space-between' }}>
            <Row>
              <Icon name="location" color={t.primary} />
              <View>
                <AppText variant="label">{settings.location?.label ?? 'مكة المكرمة (افتراضي)'}</AppText>
                <AppText variant="caption">الحساب يتم على جهازك فقط</AppText>
              </View>
            </Row>
          </Row>
          <Button kind="soft" title={locBusy ? 'جاري التحديد…' : 'استخدم موقعي الحالي'} onPress={useMyLocation} disabled={locBusy} icon="location" />
          {locError ? <AppText variant="caption" color={t.sand}>{locError}</AppText> : null}
          <Button kind="ghost" title={showCities ? 'إخفاء المدن' : 'أو اختر مدينتك'} onPress={() => setShowCities(v => !v)} style={{ paddingVertical: 6 }} />
          {showCities ? (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
              {CITIES.map(([name, latitude, longitude]) => {
                const on = settings.location?.label === name;
                return (
                  <Pressable
                    key={name}
                    accessibilityRole="radio"
                    accessibilityState={{ selected: on }}
                    onPress={() => { updateSettings({ location: { latitude, longitude, label: name } }); setShowCities(false); setLocError(null); }}
                    style={[styles.city, { borderColor: on ? t.primary : t.border, backgroundColor: on ? t.primarySoft : 'transparent' }]}
                  >
                    <AppText variant="caption" color={on ? t.primary : t.text}>{name}</AppText>
                  </Pressable>
                );
              })}
            </View>
          ) : null}

          <Pressable onPress={() => setShowMethods(v => !v)} accessibilityRole="button" style={[styles.rowBtn, { borderColor: t.border }]}>
            <View style={{ flex: 1 }}>
              <AppText variant="caption">طريقة الحساب</AppText>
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
            <AppText variant="caption" style={{ marginBottom: 6 }}>وقت العصر</AppText>
            <Segmented
              options={[{ value: 'shafi', label: 'الجمهور' }, { value: 'hanafi', label: 'الحنفي' }]}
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
      <Section title="التنبيهات">
        <Card style={{ gap: space.md }}>
          {!notificationsSupported ? (
            <AppText variant="caption">التنبيهات تعمل على الجوال فقط (iOS وأندرويد).</AppText>
          ) : notifGranted === false ? (
            <Button kind="soft" icon="bell" title="فعّل التنبيهات" onPress={async () => setNotifGranted(await ensurePermission(true))} />
          ) : null}

          <ToggleRow
            title="تنبيه النية"
            sub={`«وش نيتك اليوم؟» بعد الفجر بـ ${settings.niyyahOffsetMin} دقيقة`}
            value={settings.niyyahEnabled}
            onChange={v => updateSettings({ niyyahEnabled: v })}
          />
          {settings.niyyahEnabled ? (
            <Row style={{ justifyContent: 'space-between' }}>
              <AppText variant="caption">دقائق بعد الفجر</AppText>
              <Stepper value={settings.niyyahOffsetMin} min={0} max={180} onChange={v => updateSettings({ niyyahOffsetMin: v })} />
            </Row>
          ) : null}

          <View style={{ height: StyleSheet.hairlineWidth, backgroundColor: t.border }} />

          <ToggleRow
            title="تنبيه الميزان"
            sub={settings.mizanMode === 'afterIsha' ? `بعد العشاء بـ ${settings.mizanOffsetMin} دقيقة` : `يوميًا الساعة ${formatMinuteOfDay(settings.mizanFixed)}`}
            value={settings.mizanEnabled}
            onChange={v => updateSettings({ mizanEnabled: v })}
          />
          {settings.mizanEnabled ? (
            <>
              <Segmented
                options={[{ value: 'afterIsha', label: 'بعد العشاء' }, { value: 'fixed', label: 'وقت ثابت' }]}
                value={settings.mizanMode}
                onChange={v => updateSettings({ mizanMode: v as 'afterIsha' | 'fixed' })}
              />
              {settings.mizanMode === 'afterIsha' ? (
                <Row style={{ justifyContent: 'space-between' }}>
                  <AppText variant="caption">دقائق بعد العشاء</AppText>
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
      <Section title="تذكير بالنية (اختياري)">
        <Card style={{ paddingVertical: space.xs }}>
          <AppText variant="caption" style={{ paddingVertical: space.sm }}>يصلك التذكير فقط في الأيام اللي تختار فيها هذه النية.</AppText>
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
      <Section title="ورد القرآن اليومي">
        <Card>
          <Row style={{ justifyContent: 'space-between' }}>
            <AppText variant="label">الهدف بالصفحات</AppText>
            <Stepper value={settings.quranGoalPages} min={1} max={60} onChange={v => updateSettings({ quranGoalPages: v })} />
          </Row>
        </Card>
      </Section>

      {/* المظهر */}
      <Section title="المظهر والإحساس">
        <Card style={{ marginBottom: space.sm }}>
          <ToggleRow title="الاهتزاز" sub="عند العدّ في الأذكار والسبحة" value={settings.haptics} onChange={v => updateSettings({ haptics: v })} />
        </Card>
        <Segmented<ThemePref>
          options={[{ value: 'system', label: 'تلقائي' }, { value: 'light', label: 'فاتح' }, { value: 'dark', label: 'داكن' }]}
          value={settings.theme}
          onChange={v => updateSettings({ theme: v })}
        />
      </Section>

      {/* البيانات */}
      <Section title="بياناتك">
        <Card style={{ gap: space.md }}>
          <AppText variant="caption">كل بيانات عبادتك محفوظة على هذا الجهاز فقط. لا حسابات، ولا خوادم، ولا تتبّع.</AppText>
          <Button kind="soft" title="تصدير البيانات (JSON)" onPress={() => shareBackup(exportData())} />
          <Button kind="ghost" title="حذف كل البيانات" onPress={onDelete} />
        </Card>
      </Section>

      <AppText variant="caption" center>سكينة · الإصدار 1.0</AppText>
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
      {btn('plus', 60, 'ساعة للأمام')}
      {btn('plus', STEP, 'ربع ساعة للأمام')}
      <AppText variant="heading" style={{ minWidth: 96 }} center>{formatMinuteOfDay(value)}</AppText>
      {btn('minus', -STEP, 'ربع ساعة للخلف')}
      {btn('minus', -60, 'ساعة للخلف')}
    </Row>
  );
}

const styles = StyleSheet.create({
  rowBtn: { flexDirection: 'row', alignItems: 'center', borderTopWidth: StyleSheet.hairlineWidth, borderBottomWidth: StyleSheet.hairlineWidth, paddingVertical: space.sm },
  option: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, paddingHorizontal: space.md, borderRadius: radius.sm },
  city: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: radius.pill, borderWidth: 1 },
  timeBtn: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
});
