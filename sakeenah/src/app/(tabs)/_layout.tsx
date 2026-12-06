import { Tabs } from 'expo-router';
import { isEn, tr } from '@/i18n';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '@/components/Icon';
import { AppText } from '@/components/ui';
import { useTheme } from '@/theme';

export default function TabsLayout() {
  const t = useTheme();
  const insets = useSafeAreaInsets();
  const icon = (name: string) => ({ color }: { color: unknown }) => <Icon name={name} color={typeof color === 'string' ? color : undefined} size={23} />;
  const label = (text: string) => ({ color }: { color: unknown }) => (
    <AppText variant="caption" weight="medium" color={typeof color === 'string' ? color : undefined} style={{ fontSize: 11.5, lineHeight: 20, marginTop: 2 }}>
      {text}
    </AppText>
  );
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: t.primary,
        tabBarInactiveTintColor: t.muted,
        tabBarStyle: { backgroundColor: t.surface, borderTopColor: t.border, height: 66 + insets.bottom, paddingTop: 6, paddingBottom: insets.bottom + 6 },
        sceneStyle: { backgroundColor: t.bg },
      }}
    >
      <Tabs.Screen name="index" options={{ title: tr('اليوم', 'Today'), tabBarLabel: label(tr('اليوم', 'Today')), tabBarIcon: icon('today') }} />
      <Tabs.Screen name="quran" options={{ title: tr('القرآن', 'Quran'), tabBarLabel: label(tr('القرآن', 'Quran')), tabBarIcon: icon('quran') }} />
      <Tabs.Screen name="adhkar" options={{ title: tr('الأذكار', 'Adhkar'), tabBarLabel: label(tr('الأذكار', 'Adhkar')), tabBarIcon: icon('sun') }} />
      <Tabs.Screen name="mizan" options={{ title: tr('الميزان', 'Mizan'), tabBarLabel: label(tr('الميزان', 'Mizan')), tabBarIcon: icon('scale') }} />
      <Tabs.Screen name="more" options={{ title: tr('المزيد', 'More'), tabBarLabel: label(tr('المزيد', 'More')), tabBarIcon: icon('compass') }} />
    </Tabs>
  );
}
