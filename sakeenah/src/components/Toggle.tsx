import React from 'react';
import { Switch } from 'react-native';
import { useTheme } from '@/theme';

/** مفتاح تشغيل بألوان التطبيق (مع دعم الويب) */
export function Toggle({ value, onChange, label }: { value: boolean; onChange: (v: boolean) => void; label?: string }) {
  const t = useTheme();
  const webProps = { activeThumbColor: '#ffffff', activeTrackColor: t.primary } as object;
  return (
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
}
