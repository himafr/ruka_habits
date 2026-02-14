import { open } from 'react-native-quick-sqlite';

export  const db = open({ name: 'habits.db' });
export const initDB= ()=> {
  db.execute(`PRAGMA foreign_keys = ON;`);
 db.execute(`
    CREATE TABLE IF NOT EXISTS habits (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT,
  frequency TEXT NOT NULL  DEFAULT 'daily',
  streak_count INTEGER NOT NULL DEFAULT 0,
  last_completed TEXT, 
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  notification_enabled INTEGER NOT NULL DEFAULT 0, 
  notification_time TEXT  DEFAULT '12:00',
  notification_id TEXT 
);
    `);
    
   
  db.execute(`
  CREATE TABLE IF NOT EXISTS habit_completions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    habit_id INTEGER NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (habit_id) REFERENCES habits(id) ON DELETE CASCADE
  );
`);


};


