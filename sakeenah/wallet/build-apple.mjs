// يبني بطاقتي Apple Wallet (.pkpass) لأذكار الصباح والمساء.
// المتطلبات (انظر wallet/README.md):
//   wallet/certs/signerCert.pem  wallet/certs/signerKey.pem  wallet/certs/wwdr.pem
//   متغيرات: PASS_TYPE_ID (مثل pass.com.sakeenah.adhkar) و TEAM_ID و (اختياري) SIGNER_KEY_PASSPHRASE
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PKPass } from 'passkit-generator';
import { category } from './content.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const certDir = join(here, 'certs');
const outDir = join(here, 'out');
const { PASS_TYPE_ID, TEAM_ID, SIGNER_KEY_PASSPHRASE } = process.env;

const need = ['signerCert.pem', 'signerKey.pem', 'wwdr.pem'].filter(f => !existsSync(join(certDir, f)));
if (!PASS_TYPE_ID || !TEAM_ID || need.length) {
  console.error('ناقص:', [!PASS_TYPE_ID && 'PASS_TYPE_ID', !TEAM_ID && 'TEAM_ID', ...need.map(f => `certs/${f}`)].filter(Boolean).join('، '));
  console.error('راجع wallet/README.md');
  process.exit(1);
}

const certificates = {
  wwdr: readFileSync(join(certDir, 'wwdr.pem')),
  signerCert: readFileSync(join(certDir, 'signerCert.pem')),
  signerKey: readFileSync(join(certDir, 'signerKey.pem')),
  signerKeyPassphrase: SIGNER_KEY_PASSPHRASE,
};
const images = Object.fromEntries(['icon.png', 'icon@2x.png', 'icon@3x.png', 'logo.png', 'logo@2x.png'].map(f => [f, readFileSync(join(here, 'assets', f))]));

mkdirSync(outDir, { recursive: true });
for (const id of ['morning', 'evening']) {
  const cat = category(id);
  const passJson = {
    formatVersion: 1,
    passTypeIdentifier: PASS_TYPE_ID,
    teamIdentifier: TEAM_ID,
    serialNumber: `sakeenah-adhkar-${id}-v1`,
    organizationName: 'سكينة',
    description: cat.title,
    logoText: 'سكينة',
    foregroundColor: 'rgb(255, 255, 255)',
    backgroundColor: id === 'morning' ? 'rgb(22, 155, 84)' : 'rgb(77, 104, 70)',
    labelColor: 'rgb(214, 240, 200)',
    sharingProhibited: false,
    generic: {
      primaryFields: [{ key: 'title', label: id === 'morning' ? 'بعد الفجر' : 'بعد العصر', value: cat.title }],
      secondaryFields: [{ key: 'first', label: 'ابدأ بـ', value: 'آية الكرسي والمعوذات' }],
      auxiliaryFields: [{ key: 'hint', label: '', value: 'اضغط ⓘ لقراءة الأذكار كاملة' }],
      backFields: cat.items.map((d, i) => ({
        key: `d${i + 1}`,
        label: d.title,
        value: d.footer ? `${d.text}\n— ${d.footer}` : d.text,
        textAlignment: 'PKTextAlignmentRight',
      })),
    },
  };
  const pass = new PKPass({ 'pass.json': Buffer.from(JSON.stringify(passJson)), ...images }, certificates);
  const file = join(outDir, `adhkar-${id}.pkpass`);
  writeFileSync(file, pass.getAsBuffer());
  console.log('✓', file);
}
console.log('\nارفع الملفات على استضافة تُرسل Content-Type: application/vnd.apple.pkpass ثم ضع الروابط في src/config.ts');
