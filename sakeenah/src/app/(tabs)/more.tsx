import { router } from 'expo-router';
import React from 'react';
import { AppText, Card, NavRow, Screen, Section } from '@/components/ui';
import { space } from '@/theme';

export default function MoreScreen() {
  return (
    <Screen>
      <AppText variant="title" style={{ marginBottom: space.lg }}>المزيد</AppText>
      <Section title="عبادات">
        <Card style={{ paddingVertical: 0 }}>
          <NavRow icon="compass" title="القبلة" sub="بوصلة باتجاه الكعبة" onPress={() => router.push('/qibla')} />
          <NavRow icon="mosque" title="المساجد القريبة" sub="أقرب المساجد حولك مع الاتجاهات" onPress={() => router.push('/mosques')} />
          <NavRow icon="beads" title="السبحة" sub="عدّاد تسبيح مع اهتزاز" onPress={() => router.push('/tasbeeh')} />
          <NavRow icon="quran" title="استكمال الورد" sub="تابع وردك من حيث توقفت وتقدّم ختمتك" onPress={() => router.push('/wird')} />
          <NavRow icon="star" title="أسماء الله الحسنى" onPress={() => router.push('/names')} last />
        </Card>
      </Section>
      <Section title="أنا">
        <Card style={{ paddingVertical: 0 }}>
          <NavRow icon="chart" title="رحلتي" sub="نتائجك وملاحظات عن عاداتك" onPress={() => router.push('/journey')} />
          <NavRow icon="widget" title="الودجت والمحفظة" sub="شاشة القفل والشاشة الرئيسية وApple Wallet" onPress={() => router.push('/widgets')} />
          <NavRow icon="settings" title="الإعدادات" sub="المواقيت، التنبيهات، المظهر، بياناتك" onPress={() => router.push('/settings')} last />
        </Card>
      </Section>
    </Screen>
  );
}
