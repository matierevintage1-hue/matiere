import * as Notifications from 'expo-notifications';
import { isEn, tr } from '@/i18n';
import { Platform } from 'react-native';
import type { DayLog, Settings } from '@/models/types';
import { intentionLabel } from '@/content';
import { addDays } from './dates';
import { computePrayerTimes } from './prayerTimes';

const CHANNEL = 'mizan-daily';
const DAYS_AHEAD = 7;

export const notificationsSupported = Platform.OS !== 'web';

if (notificationsSupported) {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

export async function ensurePermission(ask = true): Promise<boolean> {
  if (!notificationsSupported) return false;
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CHANNEL, {
      name: tr('تذكيرات سكينة', 'Sakeenah reminders'),
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }
  const cur = await Notifications.getPermissionsAsync();
  if (cur.granted) return true;
  if (!ask || !cur.canAskAgain) return false;
  const req = await Notifications.requestPermissionsAsync();
  return req.granted;
}

/**
 * يعيد جدولة كل الإشعارات المحلية:
 * - «وش نيتك اليوم؟» بعد الفجر لسبعة أيام قادمة
 * - «حان وقت الميزان» بعد العشاء أو في وقت ثابت
 * - تذكير اليوم لكل نية اختارها المستخدم ولها وقت محدد
 */
export async function rescheduleAll(settings: Settings, today: DayLog): Promise<number> {
  if (!notificationsSupported) return 0;
  const granted = await ensurePermission(false);
  if (!granted) return 0;

  await Notifications.cancelAllScheduledNotificationsAsync();
  const now = Date.now();
  const jobs: Promise<string>[] = [];
  const at = (date: Date, title: string, body: string, url: string) => {
    if (date.getTime() <= now + 5_000) return;
    jobs.push(
      Notifications.scheduleNotificationAsync({
        content: { title, body, data: { url } },
        trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date, channelId: CHANNEL },
      }),
    );
  };

  const base = new Date();
  base.setHours(12, 0, 0, 0);
  for (let i = 0; i < DAYS_AHEAD; i++) {
    const day = addDays(base, i);
    const times = computePrayerTimes(day, settings);
    if (settings.niyyahEnabled) {
      at(new Date(times.fajr.getTime() + settings.niyyahOffsetMin * 60_000), tr('صباح الخير 🌿', 'Good morning 🌿'), tr('وش نيتك اليوم؟', 'What is your intention today?'), '/niyyah');
    }
    if (settings.mizanEnabled) {
      let t: Date;
      if (settings.mizanMode === 'afterIsha') {
        t = new Date(times.isha.getTime() + settings.mizanOffsetMin * 60_000);
      } else {
        t = new Date(day);
        t.setHours(Math.floor(settings.mizanFixed / 60), settings.mizanFixed % 60, 0, 0);
      }
      at(t, tr('الميزان', 'Mizan'), tr('دقيقة مع نفسك قبل النوم؟', 'A minute with yourself before sleep?'), '/mizan');
    }
  }

  for (const id of today.intentions) {
    const min = settings.intentionReminders[id];
    if (min == null) continue;
    const t = new Date();
    t.setHours(Math.floor(min / 60), min % 60, 0, 0);
    at(t, tr('تذكير بنيتك', 'Your intention'), tr(`«${intentionLabel(id, today.customIntention)}» — جدّد النية واحتسب.`, `“${intentionLabel(id, today.customIntention)}” — renew your intention and seek the reward.`), '/');
  }

  await Promise.all(jobs);
  return jobs.length;
}
