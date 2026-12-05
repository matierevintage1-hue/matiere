// يجهّز مجلد www من src مع المكتبات والخطوط ونص القرآن (يعمل بدون إنترنت)
import { cpSync, mkdirSync, rmSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const nm = join(root, 'node_modules');
const www = join(root, 'www');

rmSync(www, { recursive: true, force: true });
cpSync(join(root, 'src'), www, { recursive: true });
mkdirSync(join(www, 'vendor'), { recursive: true });
mkdirSync(join(www, 'fonts'), { recursive: true });
mkdirSync(join(www, 'data'), { recursive: true });

cpSync(join(nm, 'adhan/lib/bundles/adhan.umd.min.js'), join(www, 'vendor/adhan.js'));
cpSync(join(nm, '@fontsource/amiri-quran/files/amiri-quran-arabic-400-normal.woff2'), join(www, 'fonts/amiri-quran.woff2'));
for (const w of [400, 500, 700]) {
  cpSync(join(nm, `@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-arabic-${w}-normal.woff2`), join(www, `fonts/plex-arabic-${w}.woff2`));
  cpSync(join(nm, `@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-latin-${w}-normal.woff2`), join(www, `fonts/plex-latin-${w}.woff2`));
}

// القرآن: ملف فهرس صغير + ملف النص الكامل (المصحف العثماني من موسوعة القرآن الكريم عبر quran-json)
const quran = JSON.parse(readFileSync(join(nm, 'quran-json/dist/quran.json'), 'utf8'));
const index = quran.map(s => ({ id: s.id, name: s.name, type: s.type, n: s.total_verses }));
writeFileSync(join(www, 'data/surahs.json'), JSON.stringify(index));
writeFileSync(join(www, 'data/quran.json'), JSON.stringify(quran.map(s => s.verses.map(v => v.text))));
console.log('www ready:', quran.length, 'surahs');
