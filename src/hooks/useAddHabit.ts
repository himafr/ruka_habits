import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useHabits } from '../context/HabitContext';
import { createHabit } from '../service/habits';
import { notificationManager } from '../core/notification/notificationManger';
import { RepeatFrequency } from '@notifee/react-native';
export const frequencyOptions = ['daily', 'weekly', 'monthly'];
export type frequencyType = (typeof frequencyOptions)[number];

export function useAddHabit() {
  const { getPageData } = useHabits();
  const navigation = useNavigation();
  const [selectedFrequency, setSelectedFrequency] =
    useState<frequencyType>('daily');
  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [notification_id, setNotification_id] = useState<string>('');
  const [notification_time, setNotification_time] = useState(new Date());
  const [notification_enabled, setNotification_enabled] = useState<0 | 1>(1);

  const { name } = useAuth();
  async function handleSubmit() {
    //TODO: check info before submitting
    if (!name) {
      throw new Error('User not found');
    }

    try {
      setIsLoading(true);
      const time = `${notification_time.getHours()}:${notification_time.getMinutes()}`;
      const freq =
        selectedFrequency == 'daily'
          ? RepeatFrequency.DAILY
          : RepeatFrequency.WEEKLY;
          let notification_id="";
          if(notification_enabled){
            notification_id= await notificationManager.scheduleNotification(
              time,
              title,
              freq,
            );
          }
      await createHabit({
        title,
        description,
        frequency: selectedFrequency,
        notification_enabled,
        notification_time: time,
        notification_id,
      });
      navigation.navigate('Home' as never);
      getPageData();
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  }
  return {
    title,
    setTitle,
    description,
    setDescription,
    selectedFrequency,
    setSelectedFrequency,
    handleSubmit,
    isLoading,
    setNotification_enabled,
    setNotification_time,
    setNotification_id,
    notification_enabled,
    notification_time,
    notification_id,
  };
}
