// إعدادات النشر.
// WALLET_BASE_URL: رابط المجلد الذي تُرفع إليه بطاقات Apple Wallet الموقَّعة
// (الناتجة من: npm run wallet). اتركه فارغًا لإخفاء خيار المحفظة حتى تجهز الشهادة.
// مثال: 'https://example.com/sakeenah/wallet/'
export const WALLET_BASE_URL = '';

// خوادم Overpass (OpenStreetMap) للبحث عن المساجد القريبة — مجانية وبلا مفتاح.
export const OVERPASS_ENDPOINTS = [
  'https://overpass-api.de/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
  'https://maps.mail.ru/osm/tools/overpass/api/interpreter',
];
