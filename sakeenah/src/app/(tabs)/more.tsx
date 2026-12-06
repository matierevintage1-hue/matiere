import { router } from 'expo-router';
import { isEn, tr } from '@/i18n';
import React from 'react';
import { AppText, Card, NavRow, Screen, Section } from '@/components/ui';
import { space } from '@/theme';

export default function MoreScreen() {
  return (
    <Screen>
      <AppText variant="title" style={{ marginBottom: space.lg }}>{tr('المزيد', 'More')}</AppText>
      <Section title={tr('عبادات', 'Worship')}>
        <Card style={{ paddingVertical: 0 }}>
          <NavRow icon="compass" title={tr('القبلة', 'Qibla')} sub={tr('بوصلة باتجاه الكعبة', 'Compass pointing to the Kaaba')} onPress={() => router.push('/qibla')} />
          <NavRow icon="mosque" title={tr('المساجد القريبة', 'Nearby mosques')} sub={tr('أقرب المساجد حولك مع الاتجاهات', 'Closest mosques around you, with directions')} onPress={() => router.push('/mosques')} />
          <NavRow icon="beads" title={tr('السبحة', 'Tasbeeh')} sub={tr('عدّاد تسبيح مع اهتزاز', 'Dhikr counter with haptics')} onPress={() => router.push('/tasbeeh')} />
          <NavRow icon="quran" title={tr('استكمال الورد', 'Continue your wird')} sub={tr('تابع وردك من حيث توقفت وتقدّم ختمتك', 'Pick up where you stopped and track your khatma')} onPress={() => router.push('/wird')} />
          <NavRow icon="star" title={tr('أسماء الله الحسنى', 'The 99 Names of Allah')} onPress={() => router.push('/names')} last />
        </Card>
      </Section>
      <Section title={tr('أنا', 'Me')}>
        <Card style={{ paddingVertical: 0 }}>
          <NavRow icon="chart" title={tr('رحلتي', 'My journey')} sub={tr('نتائجك وملاحظات عن عاداتك', 'Your scores and insights about your habits')} onPress={() => router.push('/journey')} />
          <NavRow icon="widget" title={tr('الودجت والمحفظة', 'Widgets & Wallet')} sub={tr('شاشة القفل والشاشة الرئيسية وApple Wallet', 'Lock screen, home screen and Apple Wallet')} onPress={() => router.push('/widgets')} />
          <NavRow icon="settings" title={tr('الإعدادات', 'Settings')} sub={tr('المواقيت، التنبيهات، المظهر، اللغة، بياناتك', 'Prayer times, notifications, appearance, language, your data')} onPress={() => router.push('/settings')} last />
        </Card>
      </Section>
    </Screen>
  );
}
