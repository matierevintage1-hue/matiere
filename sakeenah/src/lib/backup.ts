import { File, Paths } from 'expo-file-system';
import { isEn, tr } from '@/i18n';
import * as Sharing from 'expo-sharing';
import { Platform, Share } from 'react-native';
import type { BackupFile } from '@/storage/store';
import { dayKey } from './dates';

/** يصدّر كل البيانات كملف JSON — المستخدم يختار أين يحفظه */
export async function shareBackup(data: BackupFile): Promise<void> {
  const json = JSON.stringify(data, null, 2);
  const name = `sakeenah-${dayKey()}.json`;

  if (Platform.OS === 'web') {
    const blob = new Blob([json], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    URL.revokeObjectURL(a.href);
    return;
  }

  try {
    const file = new File(Paths.cache, name);
    if (file.exists) file.delete();
    file.create();
    await file.write(json);
    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(file.uri, { mimeType: 'application/json', dialogTitle: tr('تصدير بيانات سكينة', 'Export Sakeenah data'), UTI: 'public.json' });
      return;
    }
  } catch (e) {
    console.warn('file export failed, falling back to text share', e);
  }
  await Share.share({ title: name, message: json });
}
