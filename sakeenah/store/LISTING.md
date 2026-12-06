# بيانات المتجر — سكينة / Store listing — Sakeenah

| | |
|---|---|
| Bundle ID / Package | `com.sakeenah.app` |
| الفئة / Category | Lifestyle (أو Reference) |
| التصنيف العمري / Age rating | 4+ / Everyone |
| الخصوصية في App Store | **Data Not Collected** |
| Google Play Data safety | No data collected, no data shared |
| رابط سياسة الخصوصية | https://claude.ai/artifact/UFzUoXRYZMhSSrX9CFZcoa (اجعله عامًا من زر المشاركة) |

## العربية

**الاسم:** سكينة
**العنوان الفرعي (30 حرفًا):** نيتك وصلاتك وميزان يومك

**الوصف:**
سكينة رفيقك اليومي للعبادة، بهدوء ومن غير ضغط. تبدأ يومك بنية، وتعيشه مع الصلاة والقرآن والأذكار، وتختمه بميزان رحيم — كل ذلك في أقل من دقيقتين يوميًا.

• النية: اختر نياتك صباحًا مع دليلها من السنة
• الصلاة: مواقيت دقيقة (أم القرى وغيرها) وتنبيه عند كل أذان، وتسجيل بضغطة
• القرآن: المصحف كاملًا بدون إنترنت، استكمال الورد تلقائيًا، الاستماع لكبار القراء، والحفظ بمراجعة متباعدة
• الأذكار: الصباح والمساء وبعد الصلاة والنوم بعدّاد، وأدعية حسب الحال
• الميزان: محاسبة لطيفة آخر اليوم بلا لوم ولا ألوان حمراء
• رمضان والنوافل: سحور وإفطار، تذكير بصيام الإثنين والخميس والأيام البيض وعرفة وعاشوراء، وسورة الكهف يوم الجمعة
• قضاء الفوائت، القبلة، المساجد القريبة، السبحة، الأسماء الحسنى
• ودجت للشاشة الرئيسية وشاشة القفل
• عربي وإنجليزي، فاتح وداكن

خصوصيتك أولًا: لا حسابات، لا خوادم، لا تتبّع. بياناتك على جهازك فقط.

**الكلمات المفتاحية (100 حرف):** صلاة,قرآن,أذكار,مواقيت,قبلة,ورد,نية,رمضان,حفظ,أذان,مسجد,دعاء,تسبيح,ختمة

## English

**Name:** Sakeenah
**Subtitle (30 chars):** Intention, prayer & reflection

**Description:**
Sakeenah is a calm daily companion for your worship. Begin your day with an intention, live it with prayer, Quran and adhkar, and close it with a gentle reflection — all in under two minutes a day.

• Intention: choose your morning intentions with evidence from the Sunnah
• Prayer: accurate times (Umm Al-Qura and more), an alert at every adhan, one-tap logging
• Quran: the full mushaf offline, automatic wird continuation, recitations by renowned reciters, and memorization with spaced review
• Adhkar: morning, evening, after-prayer and sleep adhkar with counters, plus duas for every occasion
• Mizan: a merciful end-of-day reflection — no blame, no red
• Ramadan & voluntary fasts: suhoor and iftar, reminders for Monday/Thursday, the White Days, Arafah and Ashura, and Al-Kahf on Fridays
• Make-up prayers, Qibla, nearby mosques, tasbeeh, the 99 Names
• Home-screen and lock-screen widgets
• Arabic & English, light & dark

Privacy first: no accounts, no servers, no tracking. Your data stays on your device.

**Keywords:** prayer,quran,adhkar,salah,qibla,muslim,islam,ramadan,dua,azan,wird,hifz,tasbeeh,mosque

## لقطات الشاشة / Screenshots
في مجلد `store/screenshots/` (1290×2796، مناسبة لـ iPhone 6.7"/6.9"). الصق في Google Play نفس الصور.

## Google Play: خدمة التشغيل في الخلفية
التطبيق يشغّل التلاوة والشاشة مقفلة، فيطلب Play Console نموذج «Foreground service permissions»:
- النوع: **Media playback**.
- الوصف: «تشغيل تلاوة القرآن الكريم صوتيًا ويستمر عند قفل الشاشة بطلب من المستخدم».
- فيديو قصير (رابط YouTube غير مدرج): افتح سورة ← اضغط تشغيل ← اقفل الشاشة والتلاوة مستمرة ← أوقفها من شاشة القفل.

## قبل الرفع / Before submitting
1. ضع `ios.appleTeamId` في app.json (مطلوب للودجت).
2. `npx eas-cli@latest build --profile production --platform all`
3. `npx eas-cli@latest submit`
4. راجع النصوص الدينية المعلّمة بـ TODO.
