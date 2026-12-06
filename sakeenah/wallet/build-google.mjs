// يجهّز روابط «Save to Google Wallet» لأذكار الصباح والمساء.
// المتطلبات (انظر wallet/README.md):
//   wallet/certs/google-service-account.json  (حساب خدمة له صلاحية Google Wallet API)
//   متغير: GOOGLE_ISSUER_ID
// الطريقة: ننشئ الفئة (class) والبطاقة (object) عبر REST مرة واحدة، ثم نوقّع JWT قصير يشير لها.
import { createSign } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { category } from './content.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const { GOOGLE_ISSUER_ID } = process.env;
let sa;
try {
  sa = JSON.parse(readFileSync(join(here, 'certs', 'google-service-account.json'), 'utf8'));
} catch {}
if (!GOOGLE_ISSUER_ID || !sa) {
  console.error('ناقص:', [!GOOGLE_ISSUER_ID && 'GOOGLE_ISSUER_ID', !sa && 'certs/google-service-account.json'].filter(Boolean).join('، '));
  console.error('راجع wallet/README.md');
  process.exit(1);
}

const b64 = o => Buffer.from(typeof o === 'string' ? o : JSON.stringify(o)).toString('base64url');
function jwt(payload) {
  const head = b64({ alg: 'RS256', typ: 'JWT' });
  const body = b64(payload);
  const sig = createSign('RSA-SHA256').update(`${head}.${body}`).sign(sa.private_key).toString('base64url');
  return `${head}.${body}.${sig}`;
}

async function accessToken() {
  const now = Math.floor(Date.now() / 1000);
  const assertion = jwt({ iss: sa.client_email, scope: 'https://www.googleapis.com/auth/wallet_object.issuer', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 });
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion }),
  });
  if (!res.ok) throw new Error(`token: ${res.status} ${await res.text()}`);
  return (await res.json()).access_token;
}

const API = 'https://walletobjects.googleapis.com/walletobjects/v1';
async function upsert(token, kind, body) {
  const h = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };
  const put = await fetch(`${API}/${kind}/${encodeURIComponent(body.id)}`, { method: 'PUT', headers: h, body: JSON.stringify(body) });
  if (put.status === 404) {
    const post = await fetch(`${API}/${kind}`, { method: 'POST', headers: h, body: JSON.stringify(body) });
    if (!post.ok) throw new Error(`${kind} insert: ${post.status} ${await post.text()}`);
  } else if (!put.ok) throw new Error(`${kind} update: ${put.status} ${await put.text()}`);
}

const token = await accessToken();
const classId = `${GOOGLE_ISSUER_ID}.sakeenah_adhkar`;
await upsert(token, 'genericClass', { id: classId });

for (const id of ['morning', 'evening']) {
  const cat = category(id);
  const objectId = `${GOOGLE_ISSUER_ID}.sakeenah_adhkar_${id}`;
  const ar = s => ({ defaultValue: { language: 'ar', value: s } });
  await upsert(token, 'genericObject', {
    id: objectId,
    classId,
    state: 'ACTIVE',
    hexBackgroundColor: id === 'morning' ? '#169B54' : '#4D6846',
    cardTitle: ar('سكينة'),
    header: ar(cat.title),
    subheader: ar(id === 'morning' ? 'بعد الفجر' : 'بعد العصر'),
    logo: { sourceUri: { uri: 'https://raw.githubusercontent.com/matierevintage1-hue/matiere/main/sakeenah/wallet/assets/icon@3x.png' } },
    textModulesData: cat.items.map((d, i) => ({ id: `d${i + 1}`, header: d.title, body: d.footer ? `${d.text}\n— ${d.footer}` : d.text })),
  });
  const save = jwt({ iss: sa.client_email, aud: 'google', typ: 'savetowallet', origins: [], payload: { genericObjects: [{ id: objectId }] } });
  console.log(`${cat.title}:\nhttps://pay.google.com/gp/v/save/${save}\n`);
}
console.log('ضع الروابط في src/config.ts (WALLET_LINKS.*.google)');
