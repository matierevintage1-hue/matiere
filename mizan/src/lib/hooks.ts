import { useEffect, useMemo, useState } from 'react';
import { useStore } from '@/storage/store';
import { computePrayerTimes, currentAndNext } from './prayerTimes';
import { parseDayKey } from './dates';

/** الوقت الحالي يتحدث كل دقيقة */
export function useNow(intervalMs = 30_000): Date {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(t);
  }, [intervalMs]);
  return now;
}

export function useTodayPrayerTimes() {
  const { settings, today } = useStore();
  const now = useNow();
  const times = useMemo(() => {
    const d = parseDayKey(today);
    d.setHours(12);
    return computePrayerTimes(d, settings);
  }, [today, settings.calcMethod, settings.asrHanafi, settings.location]);
  const { current, next } = currentAndNext(times, now);
  return { times, current, next, now };
}
