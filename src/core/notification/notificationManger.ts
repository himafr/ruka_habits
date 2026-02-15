import notifee, {
  AndroidImportance,
  TriggerType,
  TimestampTrigger,
  RepeatFrequency,
} from '@notifee/react-native';

class NotificationManager {
  async init() {
    await notifee.createChannel({
      id: 'habit-reminder',
      name: 'Habit Reminder',
      importance: AndroidImportance.HIGH,
      sound:"bell_notification",
      vibration:true,
    });
  }

  async scheduleNotification(time: string, title: string,repeatFrequency:RepeatFrequency) {
    const [hour, minute] = time.split(':').map(Number);

    const now = new Date();
    const triggerDate = new Date();
    triggerDate.setHours(hour);
    triggerDate.setMinutes(minute);
    triggerDate.setSeconds(0);

    if (triggerDate <= now) {
      triggerDate.setDate(triggerDate.getDate() + 1);
    }

    const trigger: TimestampTrigger = {
      type: TriggerType.TIMESTAMP,
      timestamp: triggerDate.getTime(),
      repeatFrequency,
    };
    return notifee.createTriggerNotification(
      {
        title: 'Habit Reminder',
        body: title,
        android: { channelId: 'habit-reminder' },
      },
      trigger
    );
  }

  async toggle(
  enabled: boolean,
  currentId: string | null,
  time: string,
  title: string,
  repeatFrequency: RepeatFrequency
) {
  // لو المستخدم قفل الإشعار
  if (!enabled && currentId) {
    await this.cancel(currentId);
    return null;
  }

  // لو المستخدم شغّل الإشعار
  if (enabled && !currentId) {
    return this.scheduleNotification(time, title, repeatFrequency);
  }

  return currentId;
}

async update(
  currentId: string | null,
  newTime: string,
  title: string,
  repeatFrequency: RepeatFrequency
) {
  if (currentId) {
    await this.cancel(currentId);
  }

  return this.scheduleNotification(newTime, title, repeatFrequency);
}

  async cancel(id: string) {
    await notifee.cancelNotification(id);
  }
  
}

export const notificationManager = new NotificationManager();
