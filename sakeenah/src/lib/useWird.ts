import { useCallback, useMemo } from 'react';
import { useStore, useToday } from '@/storage/store';
import { ayahCount, khatmaProgress, nextPos, pagesAdvanced, todayWird, type Pos } from './wird';

/** أقصى قفزة تُحتسب تلقائيًا (أكبر منها تُعدّ تنقّلًا لا قراءة) */
const MAX_AUTO_PAGES = 20;

export function useWird() {
  const { settings, updateSettings } = useStore();
  const { day, update } = useToday();
  const info = useMemo(() => todayWird(settings, day.quranPages), [settings, day.quranPages]);
  const progress = khatmaProgress(settings.lastRead);

  /** حفظ آخر آية قرأها المستخدم، واحتساب الصفحات المنجزة في ورد اليوم */
  const markRead = useCallback(
    (pos: Pos): number => {
      const delta = pagesAdvanced(settings.lastRead, pos);
      const finished = nextPos(pos) === null;
      updateSettings({
        lastRead: pos,
        ...(finished ? { khatmat: (settings.khatmat ?? 0) + 1 } : null),
      });
      const counted = delta > 0 && delta <= MAX_AUTO_PAGES ? delta : 0;
      if (counted) update(d => ({ quranPages: d.quranPages + counted }));
      return counted;
    },
    [settings.lastRead, settings.khatmat, updateSettings, update],
  );

  /** نقل الموضع يدويًا (بداية جزء/صفحة) دون احتساب صفحات */
  const jumpTo = useCallback(
    (startPos: Pos | null) => {
      updateSettings({ lastRead: startPos ? prevOf(startPos) : undefined });
    },
    [updateSettings],
  );

  return { info, progress, khatmat: settings.khatmat ?? 0, pagesToday: day.quranPages, goal: settings.quranGoalPages, markRead, jumpTo };
}

// الآية السابقة لموضع البدء (حتى يكون موضع الاستئناف هو startPos)
function prevOf(p: Pos): Pos | undefined {
  if (p.ayah > 1) return { surah: p.surah, ayah: p.ayah - 1 };
  if (p.surah > 1) return { surah: p.surah - 1, ayah: ayahCount(p.surah - 1) };
  return undefined;
}
