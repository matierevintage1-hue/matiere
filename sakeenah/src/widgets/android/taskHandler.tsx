// يعمل في الخلفية عندما يطلب أندرويد تحديث الودجت (كل ٣٠ دقيقة تقريبًا أو عند إضافتها).
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { WidgetTaskHandlerProps } from 'react-native-android-widget';
import { dayKey } from '@/lib/dates';
import { DEFAULT_SETTINGS, emptyDay, type DayLog, type Settings } from '@/models/types';
import { KEY_DAYS, KEY_SETTINGS } from '@/storage/store';
import { buildSnapshot } from '../snapshot';
import { renderEmptyWidget, renderSakeenahWidget } from './SakeenahWidget';

export async function widgetTaskHandler(props: WidgetTaskHandlerProps) {
  if (props.widgetAction === 'WIDGET_DELETED') return;
  try {
    const [[, s], [, d]] = await AsyncStorage.multiGet([KEY_SETTINGS, KEY_DAYS]);
    const settings: Settings = { ...DEFAULT_SETTINGS, ...(s ? JSON.parse(s) : {}) };
    const days: Record<string, DayLog> = d ? JSON.parse(d) : {};
    const key = dayKey();
    props.renderWidget(renderSakeenahWidget(buildSnapshot(settings, days[key] ?? emptyDay(key)), props.widgetInfo));
  } catch {
    props.renderWidget(renderEmptyWidget());
  }
}
