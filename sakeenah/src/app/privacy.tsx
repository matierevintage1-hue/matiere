import React from 'react';
import { AppText, Card, Screen } from '@/components/ui';
import { tr } from '@/i18n';
import { space } from '@/theme';

const POINTS: [string, string][] = [
  ['لا حسابات، ولا خوادم، ولا أدوات تتبّع أو إعلانات.', 'No accounts, no servers, no tracking or ads.'],
  ['كل ما تسجّله محفوظ على جهازك فقط، وتقدر تصدّره أو تحذفه من الإعدادات.', 'Everything you log stays on your device only; export or delete it from Settings.'],
  ['موقعك يُستخدم على الجهاز لحساب المواقيت والقبلة فقط.', 'Your location is used on the device only for prayer times and the Qibla.'],
  ['البحث عن المساجد يرسل موقعك التقريبي إلى OpenStreetMap — فقط عند ضغطك «ابحث حولي».', 'Mosque search sends your approximate location to OpenStreetMap — only when you tap “Search around me”.'],
  ['الاستماع للتلاوة يطلب ملفات الصوت من everyayah.com (رقم الآية فقط).', 'Recitation requests audio files from everyayah.com (verse number only).'],
  ['الإشعارات تُجدول محليًا على جهازك.', 'Notifications are scheduled locally on your device.'],
];

export default function PrivacyScreen() {
  return (
    <Screen title={tr('الخصوصية', 'Privacy')} back>
      <Card tone="primary" style={{ marginBottom: space.md }}>
        <AppText variant="heading">{tr('بيانات عبادتك تبقى على جهازك', 'Your worship data stays on your device')}</AppText>
      </Card>
      <Card style={{ gap: space.sm }}>
        {POINTS.map((p, i) => (
          <AppText key={i}>• {tr(p[0], p[1])}</AppText>
        ))}
      </Card>
    </Screen>
  );
}
