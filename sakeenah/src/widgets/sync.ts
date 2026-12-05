// يرسل لقطة البيانات للودجت. في Expo Go والويب لا توجد ودجت، فتتجاهل هذه الدالة بهدوء.
import { ExtensionStorage } from '@bacons/apple-targets';
import Constants, { ExecutionEnvironment } from 'expo-constants';
import { Platform } from 'react-native';
import { IOS_APP_GROUP } from '@/config';
import type { DayLog, Settings } from '@/models/types';
import { buildSnapshot } from './snapshot';

const inExpoGo = Constants.executionEnvironment === ExecutionEnvironment.StoreClient;

export async function syncWidgets(settings: Settings, today: DayLog): Promise<void> {
  if (Platform.OS === 'web' || inExpoGo) return;
  const snap = buildSnapshot(settings, today);

  if (Platform.OS === 'ios') {
    const storage = new ExtensionStorage(IOS_APP_GROUP);
    storage.set('snapshot', JSON.stringify(snap));
    ExtensionStorage.reloadWidget();
    return;
  }

  if (Platform.OS === 'android') {
    try {
      const { requestWidgetUpdate } = require('react-native-android-widget') as typeof import('react-native-android-widget');
      const { renderSakeenahWidget } = require('./android/SakeenahWidget') as typeof import('./android/SakeenahWidget');
      await requestWidgetUpdate({ widgetName: 'Sakeenah', renderWidget: info => renderSakeenahWidget(snap, info) });
    } catch (e) {
      console.warn('android widget update failed', e);
    }
  }
}
