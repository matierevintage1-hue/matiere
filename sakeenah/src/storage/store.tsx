import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { DEFAULT_SETTINGS, emptyDay, type DayLog, type Settings } from '@/models/types';
import { dayKey } from '@/lib/dates';

// التخزين محلي فقط (AsyncStorage). لا خادم، لا حسابات، لا تحليلات.
export const KEY_SETTINGS = 'sakeenah:settings:v1';
export const KEY_DAYS = 'sakeenah:days:v1';

export interface BackupFile {
  app: 'sakeenah';
  version: 1;
  exportedAt: string;
  settings: Settings;
  days: Record<string, DayLog>;
}

interface StoreValue {
  ready: boolean;
  settings: Settings;
  days: Record<string, DayLog>;
  today: string;
  getDay: (date: string) => DayLog;
  updateDay: (date: string, patch: Partial<DayLog> | ((d: DayLog) => Partial<DayLog>)) => void;
  updateSettings: (patch: Partial<Settings>) => void;
  exportData: () => BackupFile;
  deleteAll: () => Promise<void>;
}

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [days, setDays] = useState<Record<string, DayLog>>({});
  const [today, setToday] = useState(dayKey());
  const loaded = useRef(false);

  useEffect(() => {
    (async () => {
      try {
        const [s, d] = await AsyncStorage.multiGet([KEY_SETTINGS, KEY_DAYS]);
        if (s[1]) setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(s[1]) });
        if (d[1]) setDays(JSON.parse(d[1]));
      } catch (e) {
        console.warn('sakeenah: failed to load data', e);
      } finally {
        loaded.current = true;
        setReady(true);
      }
    })();
  }, []);

  // تحديث «اليوم» عند منتصف الليل
  useEffect(() => {
    const t = setInterval(() => setToday(prev => (prev === dayKey() ? prev : dayKey())), 30_000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (loaded.current) AsyncStorage.setItem(KEY_SETTINGS, JSON.stringify(settings)).catch(() => {});
  }, [settings]);
  useEffect(() => {
    if (loaded.current) AsyncStorage.setItem(KEY_DAYS, JSON.stringify(days)).catch(() => {});
  }, [days]);

  const getDay = useCallback((date: string) => days[date] ?? emptyDay(date), [days]);

  const updateDay = useCallback<StoreValue['updateDay']>((date, patch) => {
    setDays(prev => {
      const cur = prev[date] ?? emptyDay(date);
      const p = typeof patch === 'function' ? patch(cur) : patch;
      return { ...prev, [date]: { ...cur, ...p } };
    });
  }, []);

  const updateSettings = useCallback((patch: Partial<Settings>) => setSettings(prev => ({ ...prev, ...patch })), []);

  const exportData = useCallback(
    (): BackupFile => ({ app: 'sakeenah', version: 1, exportedAt: new Date().toISOString(), settings, days }),
    [settings, days],
  );

  const deleteAll = useCallback(async () => {
    await AsyncStorage.multiRemove([KEY_SETTINGS, KEY_DAYS]);
    setSettings(DEFAULT_SETTINGS);
    setDays({});
  }, []);

  const value = useMemo(
    () => ({ ready, settings, days, today, getDay, updateDay, updateSettings, exportData, deleteAll }),
    [ready, settings, days, today, getDay, updateDay, updateSettings, exportData, deleteAll],
  );
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const v = useContext(StoreContext);
  if (!v) throw new Error('useStore must be used inside StoreProvider');
  return v;
}

export function useToday() {
  const { today, getDay, updateDay } = useStore();
  const day = getDay(today);
  const update = useCallback((patch: Parameters<StoreValue['updateDay']>[1]) => updateDay(today, patch), [today, updateDay]);
  return { date: today, day, update };
}
