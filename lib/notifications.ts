import notifee, { AuthorizationStatus } from '@notifee/react-native';
import { Platform, PermissionsAndroid } from 'react-native';

export async function ensureNotificationPermission() {
  // Android أقل من 13 مش محتاج runtime permission
  if (Platform.OS === 'android' && Platform.Version < 33) {
    return true;
  }

  // Android 13+
  if (Platform.OS === 'android') {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
    );

    return granted === PermissionsAndroid.RESULTS.GRANTED;
  }

  // iOS
  const settings = await notifee.getNotificationSettings();

  if (
    settings.authorizationStatus === AuthorizationStatus.AUTHORIZED ||
    settings.authorizationStatus === AuthorizationStatus.PROVISIONAL
  ) {
    return true;
  }

  const newSettings = await notifee.requestPermission();

  return (
    newSettings.authorizationStatus === AuthorizationStatus.AUTHORIZED ||
    newSettings.authorizationStatus === AuthorizationStatus.PROVISIONAL
  );
}
