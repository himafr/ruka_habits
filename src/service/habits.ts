// Read specific columns

import { db } from '../core/database/db';
import { HabitCompletions, HabitType } from '../types/database.type';

// let { data: habits, error } = await supabase
//   .from('habits')
//   .select('some_column,other_column')

// Read referenced tables

// let { data: habits, error } = await supabase
//   .from('habits')
//   .select(`
//     some_column,
//     other_table (
//       foreign_key
//     )
//   `)

// With pagination

// let { data: habits, error } = await supabase
//   .from('habits')
//   .select('*')
//   .range(0, 9)

// Filtering
// Documentation

// Supabase provides a wide range of filters

// With filtering

// let { data: habits, error } = await supabase
//   .from('habits')
//   .select("*")

//   // Filters
//   .eq('column', 'Equal to')
//   .gt('column', 'Greater than')
//   .lt('column', 'Less than')
//   .gte('column', 'Greater than or equal to')
//   .lte('column', 'Less than or equal to')
//   .like('column', '%CaseSensitive%')
//   .ilike('column', '%CaseInsensitive%')
//   .is('column', null)
//   .in('column', ['Array', 'Values'])
//   .neq('column', 'Not equal to')

//   // Arrays
//   .contains('array_column', ['array', 'contains'])
//   .containedBy('array_column', ['contained', 'by'])

//   // Logical operators
//   .not('column', 'like', 'Negate filter')
//   .or('some_column.eq.Some value, other_column.eq.Other value')

export async function getMyHabits(): Promise<HabitType[]> {
  const res = db.execute(`SELECT * FROM habits ORDER BY created_at DESC`);
  
  return res.rows?._array as HabitType[];
}
export async function getTodayCompletedHabitsId(): Promise<{ habitsId: string[]; habits: HabitType[] }> {
  // let { data: habits, error } = await supabase
  //   .from('habits')
  //   .select('*')
  //   .eq('user_id', id)
  //   .gt('last_completed', new Date().toISOString().split('T')[0])
  //   .gt('streak_count', 0)
  //   .order('last_completed', { ascending: false });
  const query = `
  SELECT *
  FROM habits
  WHERE last_completed > date('now')
    AND streak_count > 0
  ORDER BY last_completed DESC
`;

const res = await db.executeAsync(query);
if (!res.rows?._array) throw new Error('No Data');
const habits=res.rows._array
const habitsId: string[] = habits.map(habit => habit.id);
return { habitsId, habits };
}
export async function getTodayCompletedHabits(): Promise<{ habitsCompleted: HabitCompletions[] }> {
  // let { data: habit_completions, error } = await supabase
  //   .from('habit_completions')
  //   .select('*')
  //   .eq('user_id', id);
  const query = `
  SELECT *
  FROM habit_completions
  `;
  
  const res = await db.executeAsync(query);
  
  if (!res.rows?._array) throw new Error('No Data');
  return { habitsCompleted: res.rows._array };
}
// Insert rows

export async function createHabit({
  title,
  description,
  frequency,
  notification_enabled,
  notification_time,
  notification_id

}: Pick<
  HabitType,
  | 'title'
  | 'description'
  | 'frequency'
  | 'notification_enabled'
  | 'notification_time'
  | 'notification_id'
>) {
  try {
    const { rows, rowsAffected, insertId, metadata } = db.execute(
      `INSERT INTO habits (title, description,frequency,notification_enabled,notification_time,notification_id) VALUES (?, ?,?,?,?,?)`,
      [
        title,
        description,
        frequency,
        notification_enabled ,
        notification_time,
        notification_id
      ],
    );
    return rowsAffected;
  } catch (e) {
    throw new Error('something went wrong');
  }
}

export async function getHabit({ id }: { id: string }): Promise<HabitType> {
  // let { data: habits, error } = await supabase
  //   .from('habits')
  //   .select()
  //   .eq('id', id);
  const query = `
  SELECT *
  FROM habits
  WHERE id = ?
`;

const res = await db.executeAsync(query, [id]);


  return res.rows?._array[0];
}
// Insert many rows

// const { data, error } = await supabase
//   .from('habits')
//   .insert([
//     { some_column: 'someValue' },
//     { some_column: 'otherValue' },
//   ])
//   .select()

// Upsert matching rows
// export async function getMyHabits({id}:{id:string}){

//   const { data, error } = await supabase
//     .from('habits')
//     .upsert({ user_id: id })
//     .select();
//     if (error) throw new Error(error.message);

//     return data;
// }

// Update matching rows
export async function updateHabit({
  id,
  last_completed,
}: Pick<HabitType, 'id' | 'last_completed'>) {
  const habit = await getHabit({ id });

  if (!habit) throw new Error('Habit not found');

  // const { data, error } = await supabase
  //   .from('habits')
  //   .update({ last_completed, streak_count: habit.streak_count + 1 })
  //   .eq('id', id)
  //   .select();
  await db.executeAsync(
  `
  UPDATE habits
  SET last_completed = ?,
      streak_count = streak_count + 1
  WHERE id = ?;
  `,
  [last_completed, id]
);

const { rows } = await db.executeAsync(
  `SELECT * FROM habits WHERE id = ? LIMIT 1;`,
  [id]
);

  return rows?._array;
}
// Delete rows
// Documentation

// delete lets you delete rows. delete will match all rows by default, so remember to specify your filters!

// Delete matching rows
export async function deleteHabit({ id }: { id: string }) {
const query = `
  DELETE FROM habits
  WHERE id = ?
`;

await db.executeAsync(query, [id]);

}

export async function completeHabit(
  completeHabit: Pick<HabitCompletions, 'habit_id' >,
): Promise<HabitCompletions> {
  // const { data, error } = await supabase
  //   .from('habit_completions')
  //   .insert([completeHabit])
  //   .select();
  
  await db.executeAsync(
  `
  INSERT INTO habit_completions (habit_id)
  VALUES (?);
  `,
  [completeHabit.habit_id]
);

// لو محتاج ترجّع الصف (زي .select())
const { rows } = await db.executeAsync(
  `
  SELECT *
  FROM habit_completions
  WHERE id = last_insert_rowid();
  `
);


  return rows?._array[0];
}
