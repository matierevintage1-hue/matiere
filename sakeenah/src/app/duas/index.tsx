import { router } from 'expo-router';
import React from 'react';
import { Card, NavRow, Screen } from '@/components/ui';
import { DUAS, duaTitle } from '@/content/duas';
import { tr } from '@/i18n';

export default function DuasScreen() {
  return (
    <Screen title={tr('أدعية حسب الحال', 'Duas for every occasion')} back>
      <Card style={{ paddingVertical: 0 }}>
        {DUAS.map((c, i) => (
          <NavRow
            key={c.id}
            icon={c.icon}
            title={duaTitle(c)}
            sub={tr(`${c.items.length} ${c.items.length === 1 ? 'دعاء' : 'أدعية'}`, `${c.items.length} ${c.items.length === 1 ? 'dua' : 'duas'}`)}
            onPress={() => router.push({ pathname: '/duas/[id]', params: { id: c.id } })}
            last={i === DUAS.length - 1}
          />
        ))}
      </Card>
    </Screen>
  );
}
