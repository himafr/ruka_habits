export interface HabitType {
  id: string;
  created_at: string;
  description: string;
  frequency: 'daily' | 'weekly' | 'monthly'|string;
  last_completed: string;
  streak_count: number;
  title: string;
  updated_at: string;
  notification_enabled: 0|1;
  notification_time: string | null;
  notification_id:string
}

export interface HabitCompletions {
  created_at: string;
  habit_id: string;
  id: string;
}

export interface StreakData {
  total: number;
  bestStreak: number;
  streak: number;
}
