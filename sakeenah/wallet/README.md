# بطاقات الأذكار في المحفظة

بطاقتان: **أذكار الصباح** و**أذكار المساء**. النص الكامل في ظهر البطاقة (زر ⓘ).
النصوص تُقرأ من `src/content/adhkar.ts` والآيات من نص المصحف المضمّن، فأي تعديل هناك ينعكس هنا.

## Apple Wallet

تحتاج **حساب Apple Developer** (٩٩ دولار سنويًا).

1. من [developer.apple.com](https://developer.apple.com/account/resources/identifiers/list/passTypeId) ← Identifiers ← **Pass Type IDs** ← أضف مثلًا `pass.com.sakeenah.adhkar`.
2. اضغط عليه ← **Create Certificate** ← ارفع CSR (من Keychain Access ← Certificate Assistant ← Request a Certificate…) ← نزّل الشهادة `pass.cer`.
3. حوّل الشهادة والمفتاح إلى PEM وضعها في `wallet/certs/` (المجلد متجاهَل في git):
   ```bash
   # صدّر الشهادة مع المفتاح من Keychain بصيغة .p12 ثم:
   openssl pkcs12 -in pass.p12 -clcerts -nokeys -out wallet/certs/signerCert.pem -legacy
   openssl pkcs12 -in pass.p12 -nocerts -out wallet/certs/signerKey.pem -legacy
   # شهادة Apple الوسيطة (WWDR G4):
   curl -o wwdr.cer https://www.apple.com/certificateauthority/AppleWWDRCAG4.cer
   openssl x509 -inform der -in wwdr.cer -out wallet/certs/wwdr.pem
   ```
4. ابنِ البطاقات:
   ```bash
   PASS_TYPE_ID=pass.com.sakeenah.adhkar TEAM_ID=XXXXXXXXXX SIGNER_KEY_PASSPHRASE=كلمة_السر npm run wallet:apple
   ```
   الناتج: `wallet/out/adhkar-morning.pkpass` و `adhkar-evening.pkpass`.
5. ارفعها على استضافة ترسل `Content-Type: application/vnd.apple.pkpass`
   (مثل Netlify / Cloudflare Pages / S3) وضع الروابط في `src/config.ts` ← `WALLET_LINKS.*.apple`.
   يظهر زر «أضف إلى Apple Wallet» تلقائيًا أسفل شاشتي أذكار الصباح والمساء.

## Google Wallet

1. فعّل [Google Wallet API](https://pay.google.com/business/console) واحصل على **Issuer ID**.
2. من Google Cloud أنشئ **Service Account** ونزّل مفتاحه JSON إلى `wallet/certs/google-service-account.json`،
   ثم أضف بريد الحساب كمستخدم في Google Pay & Wallet Console.
3. شغّل:
   ```bash
   GOOGLE_ISSUER_ID=3388000000000000000 npm run wallet:google
   ```
   يطبع رابطين «Save to Google Wallet» — ضعهما في `src/config.ts` ← `WALLET_LINKS.*.google`.

> ⚠️ سكربت Google لم يُجرَّب على حساب حقيقي بعد. وGoogle تتوقع غالبًا بطاقة لكل مستخدم؛
> هنا بطاقة واحدة مشتركة لأن المحتوى ثابت — تأكد أنه مقبول لحسابك قبل النشر.
