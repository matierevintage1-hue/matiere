// يجهّز نصوص الأذكار للبطاقات (يقرأ الآيات من نص المصحف المضمّن)
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const quran = JSON.parse(readFileSync(require.resolve('quran-json/dist/quran.json'), 'utf8'));
const { ADHKAR } = await import('../src/content/adhkar.ts');

const AR = '٠١٢٣٤٥٦٧٨٩';
const ar = n => String(n).replace(/\d/g, d => AR[d]);

export function dhikrText(d) {
  if (!d.q) return d.text;
  const [s, a, b] = d.q;
  const verses = quran[s - 1].verses.slice(a - 1, b).map((v, i) => `${v.text} ﴿${ar(a + i)}﴾`);
  return [d.opening, d.bismillah ? 'بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ' : null, verses.join(' ')].filter(Boolean).join('\n');
}

export function category(id) {
  const cat = ADHKAR.find(c => c.id === id);
  return {
    title: cat.title,
    items: cat.items.map(d => ({
      title: d.title ?? (d.count > 1 ? `${ar(d.count)} مرات` : 'مرة واحدة'),
      text: dhikrText(d),
      count: d.count,
      footer: [d.count > 1 && d.title ? `يُقال ${ar(d.count)} مرات` : null, d.source ? `رواه ${d.source}`.replace('رواه متفق', 'متفق') : null].filter(Boolean).join(' · '),
    })),
  };
}
