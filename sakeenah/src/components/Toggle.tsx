import React from 'react';
import { Platform, Switch, View } from 'react-native';
import { isEn } from '@/i18n';
import { useTheme } from '@/theme';

/** مفتاح تشغيل بألوان التطبيق (مع دعم الويب) */
export function Toggle({ value, onChange, label }: { value: boolean; onChange: (v: boolean) => void; label?: string }) {
  const t = useTheme();
  const webProps = { activeThumbColor: '#ffffff', activeTrackColor: t.primary } as object;
  const sw = (
    <Switch
      value={value}
      onValueChange={onChange}
      accessibilityLabel={label}
      trackColor={{ true: t.primary, false: t.surfaceAlt }}
      thumbColor="#ffffff"
      ios_backgroundColor={t.surfaceAlt}
      {...webProps}
    />
  );
  // مفتاح الويب يُرسم بشكل خاطئ داخل RTL: نرسمه LTR ونعكسه أفقيًا في العربية
  if (Platform.OS !== 'web') return sw;
  return <View style={{ direction: 'ltr', transform: isEn() ? undefined : [{ scaleX: -1 }] }}>{sw}</View>;
}
