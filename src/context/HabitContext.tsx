import { createContext, useContext, useState } from "react";
import {
    getMyHabits,
    getTodayCompletedHabits,
    getTodayCompletedHabitsId,
    getTodayHabitsToFinish,
} from "../service/habits";
import { HabitCompletions, HabitType } from "../types/database.type";
import { useAuth } from "./AuthContext";

interface HabitContextType {
  habits: HabitType[];
  todayHabits:HabitType[];
  nextHabits:HabitType[];
  completedHabitsId: HabitType["id"][];
  completedHabits: HabitCompletions[];
  getPageData: () => void;
}

const HabitContext = createContext<HabitContextType | undefined>(undefined);

export function HabitProvider({ children }: { children: React.ReactNode }) {
  const [habits, setHabits] = useState<HabitType[]>([]);
  const [completedHabitsId, setCompletedHabitsId] = useState<HabitType["id"][]>(
    [],
  );
  const [completedHabits, setCompletedHabits] = useState<HabitCompletions[]>(
    [],
  );
   const [todayHabits,setTodayHabits]=useState<HabitType[]>([])
    const [nextHabits,setNextHabits]=useState<HabitType[]>([])

  const { name } = useAuth();
  function getPageData() {
    if (!name) return;
    getTodayCompletedHabitsId().then(({ habitsId }) => {
      setCompletedHabitsId(habitsId);
    });

    getMyHabits().then((res) => {
      setHabits(res);
    });
    getTodayHabitsToFinish().then(({habitsToday,habitsId})=>{
      setTodayHabits(habitsToday);
      const otherHabits=habits.filter((h)=>!habitsId.includes(h.id))
      setNextHabits(otherHabits);
    })
    getTodayCompletedHabits().then(({ habitsCompleted }) => {
      setCompletedHabits(habitsCompleted);
    });
  }

  return (
    <HabitContext.Provider
      value={{
        habits,
        completedHabitsId,
        completedHabits,
        getPageData,
        nextHabits,
        todayHabits
      }}
    >
      {children}
    </HabitContext.Provider>
  );
}
export function useHabits() {
  const context = useContext(HabitContext);
  if (context === undefined) {
    throw new Error("you are out of Habit context ");
  }
  return context;
}
