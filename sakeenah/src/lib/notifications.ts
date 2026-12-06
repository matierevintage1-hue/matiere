import * as Notifications from 'expo-notifications';
import { isEn, tr } from '@/i18n';
import { Platform } from 'react-native';
import type { DayLog, Settings } from '@/models/types';
import { intentionLabel } from '@/content';
import { addDays } from './dates';
import { computePrayerTimes, PRAYER_NAMES } from './prayerTimes';
import { fastLabel, isFriday, isRamadan, sunnahFast } from './seasons';
import { PRAYER_KEYS } from '@/models/types';

const CHANNEL = 'mizan-daily';
const PRAYER_CHANNEL = 'prayer-times';
const DAYS_AHEAD = 7;
/** iOS يحتفظ بـ 64 إشعارًا مجدولًا كحد أقصى: نجدول الأقرب أولًا */
const MAX_PENDING = 60;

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
    await Notifications.setNotificationChannelAsync(PRAYER_CHANNEL, {
      name: tr('مواقيت الصلاة', 'Prayer times'),
      importance: Notifications.AndroidImportance.HIGH,
      sound: 'default',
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
  type Job = { date: Date; title: string; body: string; url: string; channel: string };
  const pending: Job[] = [];
  const at = (date: Date, title: string, body: string, url: string, channel = CHANNEL) => {
    if (date.getTime() <= now + 5_000) return;
    pending.push({ date, title, body, url, channel });
  };

  const base = new Date();
  base.setHours(12, 0, 0, 0);
  for (let i = 0; i < DAYS_AHEAD; i++) {
    const day = addDays(base, i);
    const times = computePrayerTimes(day, settings);
    const ramadan = isRamadan(day, settings);

    // مواقيت الصلاة
    const pa = settings.prayerAlerts;
    if (pa?.enabled) {
      for (const p of PRAYER_KEYS) {
        if (!pa.prayers[p]) continue;
        const name = PRAYER_NAMES[p];
        const iftar = ramadan && p === 'maghrib';
        at(
          times[p],
          iftar ? tr('حان وقت الإفطار', 'Time to break your fast') : tr(`حان وقت صلاة ${name}`, `It’s time for ${name}`),
          iftar ? tr('ذهب الظمأ، وابتلت العروق، وثبت الأجر إن شاء الله', 'The thirst is gone, the veins are moistened, and the reward is certain, in sha Allah') : tr('الصلاة خير من كل ما يشغلك الآن', 'Prayer is better than whatever is keeping you busy'),
          '/',
          PRAYER_CHANNEL,
        );
        if (pa.preMin > 0) {
          at(new Date(times[p].getTime() - pa.preMin * 60_000), tr(`${name} بعد ${pa.preMin} دقيقة`, `${name} in ${pa.preMin} minutes`), tr('استعد للصلاة', 'Get ready for prayer'), '/');
        }
      }
    }

    // السحور في رمضان
    if (ramadan && settings.suhoorMin > 0) {
      at(new Date(times.fajr.getTime() - settings.suhoorMin * 60_000), tr('السحور', 'Suhoor'), tr(`يبقى ${settings.suhoorMin} دقيقة على الفجر. تسحّروا فإن في السحور بركة`, `${settings.suhoorMin} minutes until Fajr. Eat suhoor, for there is blessing in it`), '/');
    }

    // ليلة صيام النافلة: تذكير الساعة ٩ مساءً في اليوم السابق
    if (settings.fastingAlerts) {
      const next = addDays(day, 1);
      const f = sunnahFast(next, settings);
      if (f && f !== 'shawwal') {
        const eve = new Date(day);
        eve.setHours(21, 0, 0, 0);
        at(eve, tr(`غدًا ${fastLabel(f)}`, `Tomorrow: ${fastLabel(f)}`), tr('انوِ الصيام من الليلة، وتسحّر ولو بشربة ماء', 'Make your intention tonight, and have suhoor even if just a sip of water'), '/');
      }
    }

    // يوم الجمعة: سورة الكهف بعد الشروق بساعتين
    if (settings.kahfAlert && isFriday(day)) {
      at(new Date(times.sunrise.getTime() + 2 * 3600_000), tr('يوم الجمعة', 'Jumu‘ah'), tr('لا تنسَ سورة الكهف والإكثار من الصلاة على النبي ﷺ', 'Don’t forget Surah Al-Kahf and sending abundant blessings on the Prophet ﷺ'), '/surah/18');
    }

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

  const chosen = pending.sort((a, b) => a.date.getTime() - b.date.getTime()).slice(0, MAX_PENDING);
  await Promise.all(
    chosen.map(j =>
      Notifications.scheduleNotificationAsync({
        content: { title: j.title, body: j.body, data: { url: j.url }, sound: 'default' },
        trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: j.date, channelId: j.channel },
      }),
    ),
  );
  return chosen.length;
}
