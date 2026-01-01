
import { Habit, CheckIn, Badge } from '../types';

const STORAGE_KEYS = {
  HABITS: 'habit_quest_habits',
  CHECK_INS: 'habit_quest_checkins',
  BADGES: 'habit_quest_badges'
};

export const StorageService = {
  saveHabits: (habits: Habit[]) => {
    localStorage.setItem(STORAGE_KEYS.HABITS, JSON.stringify(habits));
  },
  getHabits: (): Habit[] => {
    const data = localStorage.getItem(STORAGE_KEYS.HABITS);
    return data ? JSON.parse(data) : [];
  },
  saveCheckIns: (checkins: CheckIn[]) => {
    localStorage.setItem(STORAGE_KEYS.CHECK_INS, JSON.stringify(checkins));
  },
  getCheckIns: (): CheckIn[] => {
    const data = localStorage.getItem(STORAGE_KEYS.CHECK_INS);
    return data ? JSON.parse(data) : [];
  },
  saveBadges: (badges: Badge[]) => {
    localStorage.setItem(STORAGE_KEYS.BADGES, JSON.stringify(badges));
  },
  getBadges: (): Badge[] => {
    const data = localStorage.getItem(STORAGE_KEYS.BADGES);
    return data ? JSON.parse(data) : [];
  }
};
