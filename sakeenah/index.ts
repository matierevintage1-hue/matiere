// نقطة الدخول: Expo Router + تسجيل معالج ودجت أندرويد (في النسخة المبنية فقط، لا في Expo Go).
import 'expo-router/entry';
import { Platform } from 'react-native';

if (Platform.OS === 'android') {
  try {
    const { registerWidgetTaskHandler } = require('react-native-android-widget');
    const { widgetTaskHandler } = require('./src/widgets/android/taskHandler');
    registerWidgetTaskHandler(widgetTaskHandler);
  } catch {
    // Expo Go: لا توجد ودجت
  }
}
