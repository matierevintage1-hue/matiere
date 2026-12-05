import { Tabs } from 'expo-router';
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
      <Tabs.Screen name="index" options={{ title: 'اليوم', tabBarLabel: label('اليوم'), tabBarIcon: icon('today') }} />
      <Tabs.Screen name="quran" options={{ title: 'القرآن', tabBarLabel: label('القرآن'), tabBarIcon: icon('quran') }} />
      <Tabs.Screen name="adhkar" options={{ title: 'الأذكار', tabBarLabel: label('الأذكار'), tabBarIcon: icon('sun') }} />
      <Tabs.Screen name="mizan" options={{ title: 'الميزان', tabBarLabel: label('الميزان'), tabBarIcon: icon('scale') }} />
      <Tabs.Screen name="more" options={{ title: 'المزيد', tabBarLabel: label('المزيد'), tabBarIcon: icon('compass') }} />
    </Tabs>
  );
}
