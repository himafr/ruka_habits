import EmptyState from '../components/EmptyState';
import { useAuth } from '../context/AuthContext';
import { useHabits } from '../context/HabitContext';
import {
  updateNotificationHabit,
} from '../service/habits';
import { HabitType } from '../types/database.type';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { notificationManager } from '../core/notification/notificationManger';
import { RepeatFrequency } from '@notifee/react-native';
import SwipeableCard from '../components/SwipeableCard';
import { Swipeable } from 'react-native-gesture-handler';

export default function Index() {
  const [notification_time, setNotification_time] = useState<Date>(new Date());
  const { logout, name } = useAuth();
  const { completedHabitsId, getPageData, habits,nextHabits,todayHabits } = useHabits();
 
        useEffect(() => {
          getPageData();
        }, []);
  function isCompleted(habitId: string) {
    return completedHabitsId.includes(habitId);
  }
  async function onToggle({
    habit,
    toggle,
  }: {
    toggle: boolean;
    habit: HabitType;
  }) {
    if (!habit) return;
    const time = `${notification_time.getHours()}:${notification_time.getMinutes()}`;
    const freq =
      habit.frequency === 'daily'
        ? RepeatFrequency.DAILY
        : RepeatFrequency.WEEKLY;
    if (toggle) {
      const notificationId = await notificationManager.scheduleNotification(
        time,
        habit.title,
        freq,
      );
      await updateNotificationHabit({
        id: habit.id,
        notification_enabled: 1,
        notification_id: notificationId,
        notification_time: time,
      });
    } else {
      await notificationManager.cancel(habit.notification_id);
      await updateNotificationHabit({
        id: habit.id,
        notification_enabled: 0,
        notification_id: '',
        notification_time: time,
      });
    }
    getPageData();
  }


  if (!name) return null;
  
  if (!habits.length) return <EmptyState />;
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text variant="headlineSmall" style={styles.title}>
          العادات الخاصه بك
        </Text>
        <Button style={{ transform: [{ rotate: '180deg' }] }} onPress={logout}>
          <MaterialCommunityIcons name="logout" size={16} />
        </Button>
      </View>
      {habits.length === 0 && <EmptyState />}

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {todayHabits.length > 0 &&
          todayHabits.map((habit, key) => {
            return (<SwipeableCard habit={habit} isCompleted={isCompleted} key={key}  notification_time={notification_time} onToggle={onToggle} setNotification_time={setNotification_time}/>  
            );
          })}
           <View style={styles.header}>
        <Text variant="headlineSmall" style={styles.title}>
          العادات الخاصه 
        </Text>
      </View>
        {nextHabits.length > 0 &&
          nextHabits.map((habit, key) => {
            return (<SwipeableCard habit={habit} isCompleted={isCompleted} key={key}  notification_time={notification_time} onToggle={onToggle} setNotification_time={setNotification_time}/>  
            );
          })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f5f5f5',
    // direction:"rtl"
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    direction: 'rtl',
  },
  title: {
    fontWeight: 'bold',
  },
  card: {
    marginBottom: 18,
    borderRadius: 18,
    backgroundColor: '#f7f2fa',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  cardContent: {
    padding: 20,
    direction: 'rtl',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#22223b',
    flexShrink:1
  },
  cardDescription: {
    fontSize: 15,
    marginBottom: 16,
    color: '#6c6c80',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardCompleted: {
    opacity: 0.6,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff3e0',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  streakText: {
    marginLeft: 6,
    color: '#ff9800',
    fontWeight: 'bold',
    fontSize: 14,
  },
  frequencyBadge: {
    backgroundColor: '#ede7f6',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  frequencyText: {
    color: '#7c4dff',
    fontWeight: 'bold',
    fontSize: 14,
    textTransform: 'uppercase',
  },

  swipeActionRight: {
    backgroundColor: '#4caf50',
    justifyContent: 'center',
    alignItems: 'flex-end',
    flex: 1,
    borderRadius: 18,
    marginBottom: 18,
    marginTop: 2,
    paddingLeft: 16,
  },
  swipeActionLeft: {
    justifyContent: 'center',
    alignItems: 'flex-start',
    flex: 1,
    backgroundColor: '#e53935',
    borderRadius: 18,
    marginBottom: 18,
    marginTop: 2,
    paddingLeft: 16,
    // maxWidth: 60,
  },
  scrollView: {
    marginBottom: 50,
  },
});
