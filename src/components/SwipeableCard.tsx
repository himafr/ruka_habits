import { Swipeable } from "react-native-gesture-handler";
import { HabitType } from "../types/database.type";
import {  useRef } from "react";
import { notificationManager } from "../core/notification/notificationManger";
import { completeHabit, deleteHabit, getHabit, updateHabit } from "../service/habits";
import { useHabits } from "../context/HabitContext";
import { Button, Surface, Text } from "react-native-paper";
import TimePicker from "./TimePicker";
import { StyleSheet, View } from "react-native";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';


const SwipeableCard : React.FC<{habit:HabitType;isCompleted:(id:string)=>boolean;onToggle:({
    habit,
    toggle,
  }: {
    toggle: boolean;
    habit: HabitType;
  })=>void;notification_time:Date;setNotification_time:(time:Date)=>void;}> =({habit,isCompleted,onToggle,notification_time,setNotification_time})=> {
    const {getPageData}=useHabits()
      const swipeableRefs = useRef<{ [key: string]: Swipeable | null }>({});

  
        async function handleRightAction(habit: HabitType) {
            const habitCompleted = await completeHabit({
              habit_id: habit.id,
            });
            await updateHabit({
              id: habit.id,
              last_completed: habitCompleted.created_at,
            });
            getPageData();
        }
        async function handleLeftAction(habitId: string) {
          const habit = await getHabit({ id: habitId });
          await notificationManager.cancel(habit.notification_id);
          await deleteHabit({ id: habitId });
          getPageData();
        }
        const renderRightActions = ({ habitId }: { habitId: string }) => (
            <View style={styles.swipeActionRight}>
              {isCompleted(habitId) ? (
                <Text style={{ color: '#fff', fontSize: 22 }}>مكتمل</Text>
              ) : (
                <MaterialCommunityIcons name="check-circle" size={32} color={'#fff'} />
              )}
            </View>
          );
          const renderLeftActions = () => (
            <View style={styles.swipeActionLeft}>
              <MaterialCommunityIcons name="trash-can-outline" size={32} color="#fff" />
            </View>
          );
    return (
       <Swipeable
                       ref={ref => {
                         swipeableRefs.current[habit.id] = ref;
                       }}
                       key={habit.id}
                       overshootLeft={false}
                       overshootRight={false}
                       renderLeftActions={renderLeftActions}
                       renderRightActions={() =>
                         renderRightActions({ habitId: habit.id })
                       }
                       onSwipeableOpen={async dir => {
                         if (dir === 'left') {
                           handleLeftAction(habit.id);
                         }
                         if (dir === 'right' && !isCompleted(habit.id)) {
                           handleRightAction(habit);
                         }
                         swipeableRefs.current[habit.id]?.close();
                       }}
                     >
                       <Surface
                         style={[
                           styles.card,
                           isCompleted(habit.id) && styles.cardCompleted,
                         ]}
                         elevation={0}
                       >
                         <View style={styles.cardContent}>
                           <View
                             style={{
                               flexDirection: 'row',
                               justifyContent: 'space-between',
                             }}
                           >
                             <Text style={styles.cardTitle}>{habit.title}</Text>
       
                             <View style={{
                               alignItems:"flex-end"
                             }}>
                               <Button onPress={  ()=>onToggle({ toggle: habit.notification_enabled===1?false:true, habit: habit })}>
                                 {habit.notification_enabled ? (
                                   <MaterialCommunityIcons
                                     name="bell-check"
                                     size={22}
                                   />
                                 ) : (
                                   <MaterialCommunityIcons
                                     name="bell-cancel-outline"
                                     size={22}
                                   />
                                 )}
                               </Button>
                               <TimePicker
                                 setTime={setNotification_time}
                                 isVisible={habit.notification_enabled ? true : false}
                                 time={(() => {
                                   let myDate = new Date();
                                   myDate.setHours(
                                     Number(habit.notification_time?.split(':')[0]),
                                     Number(habit.notification_time?.split(':')[1]),
                                   );
                                   return habit.notification_enabled
                                     ? myDate
                                     : notification_time;
                                 })()}
                               />
                             </View>
                           </View>
       
                           <Text style={styles.cardDescription}>
                             {habit.description}
                           </Text>
                           <View style={styles.cardFooter}>
                             <View style={styles.streakBadge}>
                               <MaterialCommunityIcons
                                 name="fire"
                                 size={18}
                                 color="#ff9800"
                               />
                               <Text style={styles.streakText}>
                                 {habit.streak_count}
                                 {habit.streak_count == 0
                                   ? ' يلا بينا '
                                   : habit.streak_count == 1
                                   ? ' لقد حققت اول انجاز'
                                   : ' ايام متتاليه'}
                               </Text>
                             </View>
                             <View style={styles.frequencyBadge}>
                               <Text style={styles.frequencyText}>
                                 {habit.frequency == 'daily'
                                   ? 'يومي'
                                   : habit.frequency == 'weekly'
                                   ? 'اسبوعي'
                                   : 'شهري'}
                               </Text>
                             </View>
                           </View>
                         </View>
                       </Surface>
                     </Swipeable>
    )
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

export default SwipeableCard
