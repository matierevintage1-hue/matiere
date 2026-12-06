// تلاوة القرآن صوتيًا: آية بآية من everyayah.com (تحتاج إنترنت؛ لا يُرسل أي شيء غير رقم الآية المطلوبة).
import { setAudioModeAsync, useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { useCallback, useEffect, useRef, useState } from 'react';
import { tr } from '@/i18n';

export const RECITERS: { id: string; name: [string, string] }[] = [
  { id: 'Alafasy_128kbps', name: ['مشاري راشد العفاسي', 'Mishary Rashid Alafasy'] },
  { id: 'Husary_128kbps', name: ['محمود خليل الحصري', 'Mahmoud Khalil Al-Husary'] },
  { id: 'Minshawy_Murattal_128kbps', name: ['محمد صديق المنشاوي', 'Muhammad Siddiq Al-Minshawi'] },
  { id: 'Abdul_Basit_Murattal_192kbps', name: ['عبد الباسط عبد الصمد', 'Abdul Basit Abdul Samad'] },
  { id: 'Maher_AlMuaiqly_64kbps', name: ['ماهر المعيقلي', 'Maher Al-Muaiqly'] },
  { id: 'Abdurrahmaan_As-Sudais_192kbps', name: ['عبد الرحمن السديس', 'Abdur-Rahman As-Sudais'] },
];
export const reciterName = (id: string) => {
  const r = RECITERS.find(x => x.id === id) ?? RECITERS[0];
  return tr(r.name[0], r.name[1]);
};

const pad3 = (n: number) => String(n).padStart(3, '0');
export const ayahUrl = (reciter: string, surah: number, ayah: number) => `https://everyayah.com/data/${reciter}/${pad3(surah)}${pad3(ayah)}.mp3`;

let modeSet = false;

/**
 * تشغيل سورة آية بآية مع الانتقال التلقائي.
 * current = 0 يعني البسملة قبل الآية الأولى (لغير الفاتحة والتوبة).
 */
export function useRecitation(surah: number, totalVerses: number, reciter: string) {
  const player = useAudioPlayer(null);
  const status = useAudioPlayerStatus(player);
  const [current, setCurrent] = useState<number | null>(null);
  const [error, setError] = useState(false);
  const currentRef = useRef<number | null>(null);

  const load = useCallback(
    (a: number) => {
      currentRef.current = a;
      setCurrent(a);
      setError(false);
      try {
        player.replace({ uri: a === 0 ? ayahUrl(reciter, 1, 1) : ayahUrl(reciter, surah, a) });
        player.play();
      } catch {
        setError(true);
      }
    },
    [player, reciter, surah],
  );

  const playFrom = useCallback(
    (a: number) => {
      if (!modeSet) {
        modeSet = true;
        setAudioModeAsync({ playsInSilentMode: true, shouldPlayInBackground: true }).catch(() => {});
      }
      load(a === 1 && surah !== 1 && surah !== 9 ? 0 : a);
    },
    [load, surah],
  );

  // الانتقال للآية التالية عند انتهاء الحالية
  useEffect(() => {
    if (!status.didJustFinish || currentRef.current == null) return;
    const next = currentRef.current + 1;
    if (next <= totalVerses) load(next);
    else {
      currentRef.current = null;
      setCurrent(null);
    }
  }, [status.didJustFinish, totalVerses, load]);

  const toggle = useCallback(() => (status.playing ? player.pause() : player.play()), [player, status.playing]);
  const stop = useCallback(() => {
    player.pause();
    currentRef.current = null;
    setCurrent(null);
  }, [player]);

  // إيقاف التلاوة عند مغادرة الشاشة
  useEffect(() => () => {
    try {
      player.pause();
    } catch {}
  }, [player]);

  return { current, playing: status.playing, buffering: status.isBuffering, error, playFrom, toggle, stop };
}
