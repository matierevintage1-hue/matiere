import {
  IBMPlexSansArabic_400Regular,
  IBMPlexSansArabic_500Medium,
  IBMPlexSansArabic_700Bold,
  useFonts,
} from '@expo-google-fonts/ibm-plex-sans-arabic';
import { ScheherazadeNew_400Regular } from '@expo-google-fonts/scheherazade-new';
import * as Notifications from 'expo-notifications';
import { router, Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { I18nManager, Platform } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { notificationsSupported, rescheduleAll } from '@/lib/notifications';
import { StoreProvider, useStore, useToday } from '@/storage/store';
import { syncWidgets } from '@/widgets/sync';
import { ThemeProvider, useTheme } from '@/theme';

// واجهة عربية بالكامل من اليمين لليسار
if (Platform.OS !== 'web' && !I18nManager.isRTL) {
  I18nManager.allowRTL(true);
  I18nManager.forceRTL(true);
}
if (Platform.OS === 'web' && typeof document !== 'undefined') {
  document.documentElement.dir = 'rtl';
  document.documentElement.lang = 'ar';
}

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const [fontsLoaded] = useFonts({ IBMPlexSansArabic_400Regular, IBMPlexSansArabic_500Medium, IBMPlexSansArabic_700Bold, ScheherazadeNew_400Regular });
  return (
    <SafeAreaProvider>
      <StoreProvider>
        <Themed fontsLoaded={fontsLoaded} />
      </StoreProvider>
    </SafeAreaProvider>
  );
}

function Themed({ fontsLoaded }: { fontsLoaded: boolean }) {
  const { ready, settings } = useStore();
  const show = ready && fontsLoaded;
  useEffect(() => {
    if (show) SplashScreen.hideAsync().catch(() => {});
  }, [show]);
  if (!show) return null;
  return (
    <ThemeProvider pref={settings.theme}>
      <AppStack />
      <NotificationBridge />
    </ThemeProvider>
  );
}

function AppStack() {
  const t = useTheme();
  return (
    <>
      <StatusBar style={t.scheme === 'dark' ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: t.bg } }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="niyyah" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
        <Stack.Screen name="widgets" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
      </Stack>
    </>
  );
}

/** يفتح الشاشة المناسبة عند الضغط على الإشعار، ويعيد جدولة الإشعارات عند تغيّر الإعدادات أو النيات */
function NotificationBridge() {
  const { settings } = useStore();
  const { day } = useToday();
  const intentionsKey = day.intentions.join(',');

  // تحديث الودجت عند أي تغيير
  useEffect(() => {
    const t = setTimeout(() => syncWidgets(settings, day).catch(() => {}), 600);
    return () => clearTimeout(t);
  }, [settings, day]);

  useEffect(() => {
    if (!notificationsSupported) return;
    const t = setTimeout(() => rescheduleAll(settings, day).catch(e => console.warn('reschedule failed', e)), 800);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settings, intentionsKey, day.date]);

  useEffect(() => {
    if (!notificationsSupported) return;
    const open = (r: Notifications.NotificationResponse | null) => {
      const url = r?.notification.request.content.data?.url;
      if (typeof url === 'string') router.push(url as never);
    };
    const last = Notifications.getLastNotificationResponse();
    if (last) open(last);
    const sub = Notifications.addNotificationResponseReceivedListener(open);
    return () => sub.remove();
  }, []);
  return null;
}
