
import React, { useMemo } from 'react';
import { Habit, CheckIn, HabitStreak } from '../types';
import { CATEGORIES } from '../constants';
import { CheckCircle2, Flame, Trophy, Calendar } from 'lucide-react';

interface Props {
  habits: Habit[];
  checkIns: CheckIn[];
  onToggle: (id: string, date: string) => void;
  onAdd: () => void;
  calculateStreak: (id: string) => HabitStreak;
}

const Dashboard: React.FC<Props> = ({ habits, checkIns, onToggle, onAdd, calculateStreak }) => {
  const today = new Date().toISOString().split('T')[0];

  const summary = useMemo(() => {
    const completedToday = checkIns.filter(c => c.date === today).length;
    const total = habits.length;
    return {
      percent: total > 0 ? Math.round((completedToday / total) * 100) : 0,
      completedToday,
      total
    };
  }, [habits, checkIns, today]);

  if (habits.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mb-6">
          <Trophy className="w-10 h-10 text-indigo-400" />
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">Build Your First Habit</h3>
        <p className="text-slate-500 max-w-[240px] mb-8">Small wins everyday lead to big results in the long run.</p>
        <button 
          onClick={onAdd}
          className="px-8 py-3 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200"
        >
          Start New Habit
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Progress Card */}
      <div className="bg-indigo-600 rounded-3xl p-6 text-white shadow-xl shadow-indigo-100 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-indigo-100 text-sm font-medium">Daily Goal Progress</p>
              <h2 className="text-3xl font-bold">{summary.percent}%</h2>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
              <Flame className="w-7 h-7 text-white" />
            </div>
          </div>
          <p className="text-sm text-indigo-50">
            {summary.completedToday} of {summary.total} habits completed
          </p>
          <div className="w-full bg-indigo-900/30 h-2 rounded-full mt-4 overflow-hidden">
            <div 
              className="bg-white h-full rounded-full transition-all duration-700 ease-out"
              style={{ width: `${summary.percent}%` }}
            ></div>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-indigo-400/20 rounded-full blur-2xl"></div>
      </div>

      <div className="flex justify-between items-center px-1">
        <h3 className="text-lg font-bold text-slate-800">Today's Habits</h3>
        <div className="flex items-center gap-2 text-slate-400">
          <Calendar className="w-4 h-4" />
          <span className="text-xs font-semibold">{new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
        </div>
      </div>

      <div className="grid gap-4">
        {habits.map(habit => {
          const isCompleted = checkIns.some(c => c.habitId === habit.id && c.date === today);
          const streak = calculateStreak(habit.id);
          const category = CATEGORIES.find(c => c.id === habit.category);

          return (
            <div 
              key={habit.id}
              className={`bg-white p-4 rounded-2xl border transition-all flex items-center justify-between ${
                isCompleted ? 'border-emerald-100 bg-emerald-50/30' : 'border-slate-100'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl ${category?.color || 'bg-slate-50'} text-white`}>
                  {category?.icon}
                </div>
                <div>
                  <h4 className={`font-bold text-slate-800 ${isCompleted ? 'line-through text-slate-400' : ''}`}>
                    {habit.name}
                  </h4>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <Flame className={`w-3.5 h-3.5 ${streak.current > 0 ? 'text-orange-500' : 'text-slate-300'}`} fill={streak.current > 0 ? "currentColor" : "none"} />
                    <span className="text-[11px] font-bold text-slate-500">{streak.current} DAY STREAK</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => onToggle(habit.id, today)}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  isCompleted 
                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-100' 
                    : 'bg-slate-50 text-slate-300 hover:bg-slate-100'
                }`}
              >
                <CheckCircle2 className="w-6 h-6" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Dashboard;
