// إعدادات النشر — عدّلها بعد تجهيز الحسابات (انظر wallet/README.md)

/** App Group المشترك بين التطبيق وودجت iOS */
export const IOS_APP_GROUP = 'group.com.sakeenah.app';

/**
 * روابط بطاقات المحفظة. اتركها فارغة لإخفاء الزر.
 * apple: رابط ملف .pkpass مستضاف (يُنتج بـ npm run wallet:apple)
 * google: رابط «Save to Google Wallet» (يُنتج بـ npm run wallet:google)
 */
export const WALLET_LINKS: Record<'morning' | 'evening', { apple: string; google: string }> = {
  morning: { apple: '', google: '' },
  evening: { apple: '', google: '' },
};

/** خوادم Overpass (OpenStreetMap) للبحث عن المساجد — مجانية وبلا مفتاح */
export const OVERPASS_ENDPOINTS = [
  'https://overpass-api.de/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
];
