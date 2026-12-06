import { router } from 'expo-router';
import { isEn, tr } from '@/i18n';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EvidenceText } from '@/components/EvidenceText';
import { Icon } from '@/components/Icon';
import { AppText, Button, Input, PressableScale } from '@/components/ui';
import { INTENTIONS } from '@/content';
import type { IntentionId } from '@/models/types';
import { useToday } from '@/storage/store';
import { radius, space, useTheme } from '@/theme';

export default function NiyyahScreen() {
  const t = useTheme();
  const insets = useSafeAreaInsets();
  const { day, update } = useToday();
  const [selected, setSelected] = useState<IntentionId[]>(day.intentions);
  const [custom, setCustom] = useState(day.customIntention ?? '');

  const toggle = (id: IntentionId) =>
    setSelected(s => (s.includes(id) ? s.filter(x => x !== id) : [...s, id]));

  const save = () => {
    const intentions = selected.filter(id => id !== 'custom' || custom.trim());
    update(d => ({
      intentions,
      customIntention: custom.trim() || undefined,
      fulfilled: d.fulfilled.filter(f => intentions.includes(f)),
    }));
    close();
  };
  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: t.bg }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={{ padding: space.lg, paddingTop: insets.top + space.lg, paddingBottom: 140 }} keyboardShouldPersistTaps="handled">
        <View style={styles.head}>
          <View style={{ flex: 1 }}>
            <AppText variant="title">{tr('وش نيتك اليوم؟', 'What is your intention today?')}</AppText>
            <AppText variant="caption">{tr('اختر ما تنوي، واحتسب أجره من الآن', 'Choose what you intend, and seek its reward from now')}</AppText>
          </View>
          <Pressable onPress={close} accessibilityRole="button" accessibilityLabel={tr('إغلاق', 'Close')} hitSlop={10} style={[styles.close, { backgroundColor: t.surfaceAlt }]}>
            <Icon name="close" size={18} color={t.muted} />
          </Pressable>
        </View>

        <View style={styles.grid}>
          {INTENTIONS.map(item => {
            const on = selected.includes(item.id);
            return (
              <PressableScale
                key={item.id}
                onPress={() => toggle(item.id)}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: on }}
                accessibilityLabel={item.title}
                style={[
                  styles.card,
                  item.id === 'custom' && { width: '100%' },
                  { backgroundColor: on ? t.primarySoft : t.surface, borderColor: on ? t.primary : t.border },
                ]}
              >
                <View style={styles.cardTop}>
                  <View style={[styles.iconWrap, { backgroundColor: on ? t.surface : t.surfaceAlt }]}>
                    <Icon name={item.icon} color={on ? t.primary : t.text} size={20} />
                  </View>
                  <View style={[styles.check, { backgroundColor: on ? t.primary : 'transparent', borderColor: on ? t.primary : t.border }]}>
                    {on ? <Icon name="check" size={13} color={t.onPrimary} strokeWidth={2.5} /> : null}
                  </View>
                </View>
                <AppText variant="label" style={{ marginTop: space.sm }}>{item.title}</AppText>
                <View style={{ marginTop: space.xs }}>
                  <EvidenceText evidence={item.evidence} compact />
                </View>
              </PressableScale>
            );
          })}
        </View>

        {selected.includes('custom') ? (
          <Input
            value={custom}
            onChangeText={setCustom}
            placeholder={tr('اكتب نيتك… مثل: أزور جدتي', 'Write your intention… e.g. visit my grandmother')}
            maxLength={80}
            autoFocus
            returnKeyType="done"
            onSubmitEditing={save}
            style={{ marginTop: space.md }}
          />
        ) : null}
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + space.md, backgroundColor: t.bg, borderColor: t.border }]}>
        <Button
          title={selected.length ? tr(`توكلت على الله · ${selected.length}`, `I put my trust in Allah · ${selected.length}`) : tr('اختر نية واحدة على الأقل', 'Choose at least one intention')}
          onPress={save}
          disabled={!selected.length || (selected.length === 1 && selected[0] === 'custom' && !custom.trim())}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: space.lg },
  close: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: space.sm },
  card: { width: '48.8%', borderRadius: radius.md, borderWidth: 1, padding: space.md },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  iconWrap: { width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  check: { width: 22, height: 22, borderRadius: 11, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  footer: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: space.lg, paddingTop: space.md, borderTopWidth: StyleSheet.hairlineWidth },
});
