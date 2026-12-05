import Constants, { ExecutionEnvironment } from 'expo-constants';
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
    <Screen title="الودجت والمحفظة" back>
      {inExpoGo ? (
        <Card tone="sand" style={{ marginBottom: space.lg }}>
          <AppText variant="label">أنت تستخدم Expo Go</AppText>
          <AppText variant="caption">الودجت تظهر فقط في النسخة المثبّتة من التطبيق (Development Build أو من المتجر)، لا داخل Expo Go.</AppText>
        </Card>
      ) : null}

      <Section title={ios ? 'شاشة القفل (آيفون)' : 'شاشة القفل'}>
        <Card>
          {ios ? (
            <Steps items={['اضغط مطولًا على شاشة القفل ثم «تخصيص».', 'اختر «شاشة القفل» ثم اضغط على مكان الودجت.', 'ابحث عن «سكينة» واختر: الصلاة القادمة، أو عدد صلواتك، أو ذكر.']} />
          ) : (
            <AppText variant="caption">أغلب جوالات أندرويد لا تدعم ودجت شاشة القفل. استخدم ودجت الشاشة الرئيسية، وتصلك تنبيهات سكينة على شاشة القفل.</AppText>
          )}
        </Card>
      </Section>

      <Section title="الشاشة الرئيسية">
        <Card>
          <Steps
            items={
              ios
                ? ['اضغط مطولًا على مكان فاضي في الشاشة الرئيسية.', 'اضغط «+» أو «تعديل» ثم «إضافة ودجت».', 'ابحث عن «سكينة» واختر الحجم الصغير أو المتوسط.']
                : ['اضغط مطولًا على مكان فاضي في الشاشة الرئيسية.', 'اختر «أدوات» أو «Widgets».', 'ابحث عن «سكينة» واسحب الودجت للشاشة.']
            }
          />
        </Card>
      </Section>

      <Section title="الأذكار في المحفظة">
        <Card style={{ gap: space.md }}>
          <Row gap={space.md}>
            <Icon name="wallet" color={t.primary} />
            <AppText style={{ flex: 1 }}>بطاقة لأذكار الصباح وأخرى للمساء، تفتحها من المحفظة بدون فتح التطبيق.</AppText>
          </Row>
          {walletReady ? (
            <Row gap={space.sm}>
              <Button kind="soft" title="أذكار الصباح" style={{ flex: 1 }} onPress={() => router.push('/adhkar/morning')} />
              <Button kind="soft" title="أذكار المساء" style={{ flex: 1 }} onPress={() => router.push('/adhkar/evening')} />
            </Row>
          ) : (
            <AppText variant="caption">قريبًا — تحتاج تفعيل حساب المطوّر لإصدار البطاقات.</AppText>
          )}
        </Card>
      </Section>
    </Screen>
  );
}
