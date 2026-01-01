
export interface Habit {
  id: string;
  name: string;
  goal: string;
  category: 'health' | 'productivity' | 'learning' | 'mindfulness';
  createdAt: number;
  color: string;
}

export interface CheckIn {
  id: string;
  habitId: string;
  date: string; // ISO date string YYYY-MM-DD
  completed: boolean;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: number;
}

export type View = 'dashboard' | 'stats' | 'badges' | 'ai-coach' | 'add-habit';

export interface HabitStreak {
  current: number;
  longest: number;
  lastCheckIn?: string;
}
