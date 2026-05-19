export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  deadline?: string;
  category?: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  updatedAt: string;
}

export interface Habit {
  id: string;
  name: string;
  streak: number;
  completedDays: string[]; // ISO dates
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  type: 'event' | 'deadline';
}

export interface MoodEntry {
  date: string;
  mood: 'great' | 'good' | 'neutral' | 'bad' | 'terrible';
  note?: string;
}

export interface UserStats {
  busyness: number; // 0-100
  wellBeing: number; // 0-100
}
