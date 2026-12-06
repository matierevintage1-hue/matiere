import React from 'react';
import { View } from 'react-native';
import type { Evidence } from '@/models/types';
import { space, useTheme } from '@/theme';
import { AppText } from './ui';
import { isEn } from '@/i18n';

/** نص شرعي مع مصدره — الآيات بين ﴿ ﴾ والأحاديث بين « » */
export function EvidenceText({ evidence, compact }: { evidence: Evidence; compact?: boolean }) {
  const t = useTheme();
  const text = evidence.kind === 'ayah' ? `﴿${evidence.text}﴾` : evidence.kind === 'hadith' && !evidence.text.includes('«') ? `«${evidence.text}»` : evidence.text;
  return (
    <View style={{ gap: 2 }}>
      <AppText variant={compact ? 'caption' : 'quote'} color={compact ? t.text : undefined} numberOfLines={compact ? 4 : undefined} style={{ writingDirection: 'rtl', textAlign: isEn() ? 'right' : undefined }}>
        {text}
      </AppText>
      {evidence.meaning ? (
        <AppText variant="caption" style={{ fontStyle: 'italic', marginTop: 2 }} numberOfLines={compact ? 4 : undefined}>
          {evidence.meaning}
        </AppText>
      ) : null}
      <AppText variant="caption" color={t.sand} style={{ fontSize: compact ? 11.5 : 13, marginTop: compact ? 0 : space.xs }}>
        {evidence.source}
      </AppText>
    </View>
  );
}
