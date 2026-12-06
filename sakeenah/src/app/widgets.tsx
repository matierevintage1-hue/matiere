import Constants, { ExecutionEnvironment } from 'expo-constants';
import { isEn, tr } from '@/i18n';
import { router } from 'expo-router';
import React from 'react';
import { Platform, View } from 'react-native';
import { Icon } from '@/components/Icon';
import { AppText, Button, Card, Row, Screen, Section } from '@/components/ui';
import { WALLET_LINKS } from '@/config';
import { space, useTheme } from '@/theme';

const inExpoGo = Constants.executionEnvironment === ExecutionEnvironment.StoreClient;

function Steps({ items }: { items: string[] }) {
  const t = useTheme();
  return (
    <View style={{ gap: 6 }}>
      {items.map((s, i) => (
        <Row key={i} gap={space.sm} style={{ alignItems: 'flex-start' }}>
          <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: t.primarySoft, alignItems: 'center', justifyContent: 'center', marginTop: 2 }}>
            <AppText variant="caption" color={t.primary} weight="bold" style={{ fontSize: 11, lineHeight: 16 }}>{i + 1}</AppText>
          </View>
          <AppText style={{ flex: 1 }}>{s}</AppText>
        </Row>
      ))}
    </View>
  );
}

export default function WidgetsScreen() {
  const t = useTheme();
  const walletReady = !!(WALLET_LINKS.morning.apple || WALLET_LINKS.morning.google);
  const ios = Platform.OS !== 'android';
  return (
    <Screen title={tr('الودجت والمحفظة', 'Widgets & Wallet')} back>
      {inExpoGo ? (
        <Card tone="sand" style={{ marginBottom: space.lg }}>
          <AppText variant="label">{tr('أنت تستخدم Expo Go', 'You are using Expo Go')}</AppText>
          <AppText variant="caption">{tr('الودجت تظهر فقط في النسخة المثبّتة من التطبيق (Development Build أو من المتجر)، لا داخل Expo Go.', 'Widgets only appear in the installed app (a development build or the store version), not inside Expo Go.')}</AppText>
        </Card>
      ) : null}

      <Section title={ios ? tr('شاشة القفل (آيفون)', 'Lock screen (iPhone)') : tr('شاشة القفل', 'Lock screen')}>
        <Card>
          {ios ? (
            <Steps items={isEn() ? ['Long-press the lock screen, then tap “Customize”.', 'Choose “Lock Screen”, then tap the widget area.', 'Find “Sakeenah” and pick: next prayer, prayers done, or a dhikr.'] : ['اضغط مطولًا على شاشة القفل ثم «تخصيص».', 'اختر «شاشة القفل» ثم اضغط على مكان الودجت.', 'ابحث عن «سكينة» واختر: الصلاة القادمة، أو عدد صلواتك، أو ذكر.']} />
          ) : (
            <AppText variant="caption">{tr('أغلب جوالات أندرويد لا تدعم ودجت شاشة القفل. استخدم ودجت الشاشة الرئيسية، وتصلك تنبيهات سكينة على شاشة القفل.', 'Most Android phones do not support lock-screen widgets. Use the home-screen widget; Sakeenah notifications still appear on your lock screen.')}</AppText>
          )}
        </Card>
      </Section>

      <Section title={tr('الشاشة الرئيسية', 'Home screen')}>
        <Card>
          <Steps
            items={
              ios
                ? isEn()
                  ? ['Long-press an empty area of the home screen.', 'Tap “+” or “Edit”, then “Add Widget”.', 'Find “Sakeenah” and pick the small or medium size.']
                  : ['اضغط مطولًا على مكان فاضي في الشاشة الرئيسية.', 'اضغط «+» أو «تعديل» ثم «إضافة ودجت».', 'ابحث عن «سكينة» واختر الحجم الصغير أو المتوسط.']
                : isEn()
                  ? ['Long-press an empty area of the home screen.', 'Choose “Widgets”.', 'Find “Sakeenah” and drag the widget onto the screen.']
                  : ['اضغط مطولًا على مكان فاضي في الشاشة الرئيسية.', 'اختر «أدوات» أو «Widgets».', 'ابحث عن «سكينة» واسحب الودجت للشاشة.']
            }
          />
        </Card>
      </Section>

      <Section title={tr('الأذكار في المحفظة', 'Adhkar in Wallet')}>
        <Card style={{ gap: space.md }}>
          <Row gap={space.md}>
            <Icon name="wallet" color={t.primary} />
            <AppText style={{ flex: 1 }}>{tr('بطاقة لأذكار الصباح وأخرى للمساء، تفتحها من المحفظة بدون فتح التطبيق.', 'One pass for the morning adhkar and one for the evening — open them from Wallet without opening the app.')}</AppText>
          </Row>
          {walletReady ? (
            <Row gap={space.sm}>
              <Button kind="soft" title={tr('أذكار الصباح', 'Morning adhkar')} style={{ flex: 1 }} onPress={() => router.push('/adhkar/morning')} />
              <Button kind="soft" title={tr('أذكار المساء', 'Evening adhkar')} style={{ flex: 1 }} onPress={() => router.push('/adhkar/evening')} />
            </Row>
          ) : (
            <AppText variant="caption">{tr('قريبًا — تحتاج تفعيل حساب المطوّر لإصدار البطاقات.', 'Coming soon — issuing passes needs a developer account.')}</AppText>
          )}
        </Card>
      </Section>
    </Screen>
  );
}
