
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Habit, CheckIn, Badge, View, HabitStreak } from './types';
import { CATEGORIES, INITIAL_BADGES, NAV_ITEMS } from './constants';
import { StorageService } from './services/storageService';
import Dashboard from './components/Dashboard';
import Stats from './components/Stats';
import BadgeGallery from './components/BadgeGallery';
import AICoach from './components/AICoach';
import AddHabit from './components/AddHabit';
import { Plus, Settings } from 'lucide-react';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [habits, setHabits] = useState<Habit[]>([]);
  const [checkIns, setCheckIns] = useState<CheckIn[]>([]);
  const [badges, setBadges] = useState<Badge[]>([]);

  // Initialize data
  useEffect(() => {
    const storedHabits = StorageService.getHabits();
    const storedCheckIns = StorageService.getCheckIns();
    const storedBadges = StorageService.getBadges();
    
    setHabits(storedHabits);
    setCheckIns(storedCheckIns);
    setBadges(storedBadges.length > 0 ? storedBadges : INITIAL_BADGES);
  }, []);

  // Save on change
  useEffect(() => { StorageService.saveHabits(habits); }, [habits]);
  useEffect(() => { StorageService.saveCheckIns(checkIns); }, [checkIns]);
  useEffect(() => { StorageService.saveBadges(badges); }, [badges]);

  const calculateStreak = useCallback((habitId: string): HabitStreak => {
    const habitCheckIns = checkIns
      .filter(c => c.habitId === habitId)
      .sort((a, b) => b.date.localeCompare(a.date));

    if (habitCheckIns.length === 0) return { current: 0, longest: 0 };

    let current = 0;
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    
    const lastDate = habitCheckIns[0].date;
    const isStillActive = lastDate === today || lastDate === yesterday;

    if (isStillActive) {
      let checkDate = new Date(habitCheckIns[0].date);
      for (let i = 0; i < habitCheckIns.length; i++) {
        const checkStr = checkDate.toISOString().split('T')[0];
        const match = habitCheckIns.some(c => c.date === checkStr);
        if (match) {
          current++;
          checkDate.setDate(checkDate.getDate() - 1);
        } else {
          break;
        }
      }
    }

    return { current, longest: current, lastCheckIn: lastDate };
  }, [checkIns]);

  // Gamification Engine: Badge Check
  useEffect(() => {
    if (habits.length === 0) return;

    let updatedBadges = [...badges];
    let hasChanges = false;

    // Check Streak Milestones
    habits.forEach(h => {
      const { current } = calculateStreak(h.id);
      if (current >= 3) {
        const badgeIdx = updatedBadges.findIndex(b => b.id === 'streak-3');
        if (badgeIdx !== -1 && !updatedBadges[badgeIdx].unlockedAt) {
          updatedBadges[badgeIdx] = { ...updatedBadges[badgeIdx], unlockedAt: Date.now() };
          hasChanges = true;
        }
      }
      if (current >= 7) {
        const badgeIdx = updatedBadges.findIndex(b => b.id === 'streak-7');
        if (badgeIdx !== -1 && !updatedBadges[badgeIdx].unlockedAt) {
          updatedBadges[badgeIdx] = { ...updatedBadges[badgeIdx], unlockedAt: Date.now() };
          hasChanges = true;
        }
      }
    });

    // Check Multi-tasker Milestone (3 completed in one day)
    const today = new Date().toISOString().split('T')[0];
    const completedTodayCount = checkIns.filter(c => c.date === today).length;
    if (completedTodayCount >= 3) {
      const badgeIdx = updatedBadges.findIndex(b => b.id === 'multi-tasker');
      if (badgeIdx !== -1 && !updatedBadges[badgeIdx].unlockedAt) {
        updatedBadges[badgeIdx] = { ...updatedBadges[badgeIdx], unlockedAt: Date.now() };
        hasChanges = true;
      }
    }

    if (hasChanges) {
      setBadges(updatedBadges);
    }
  }, [checkIns, habits, calculateStreak]);

  const handleAddHabit = (habit: Habit) => {
    setHabits(prev => [habit, ...prev]);
    setActiveView('dashboard');
    
    setBadges(prev => prev.map(b => 
      b.id === 'starter' && !b.unlockedAt ? { ...b, unlockedAt: Date.now() } : b
    ));
  };

  const handleToggleCheckIn = (habitId: string, date: string) => {
    setCheckIns(prev => {
      const existing = prev.find(c => c.habitId === habitId && c.date === date);
      if (existing) {
        return prev.filter(c => c !== existing);
      } else {
        return [...prev, { id: Math.random().toString(36).substr(2, 9), habitId, date, completed: true }];
      }
    });
  };

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard 
          habits={habits} 
          checkIns={checkIns} 
          onToggle={handleToggleCheckIn}
          onAdd={() => setActiveView('add-habit')}
          calculateStreak={calculateStreak}
        />;
      case 'stats':
        return <Stats habits={habits} checkIns={checkIns} />;
      case 'ai-coach':
        return <AICoach habits={habits} checkIns={checkIns} calculateStreak={calculateStreak} />;
      case 'badges':
        return <BadgeGallery badges={badges} />;
      case 'add-habit':
        return <AddHabit onAdd={handleAddHabit} onCancel={() => setActiveView('dashboard')} />;
      default:
        return <Dashboard habits={habits} checkIns={checkIns} onToggle={handleToggleCheckIn} onAdd={() => setActiveView('add-habit')} calculateStreak={calculateStreak} />;
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen flex flex-col relative pb-24 shadow-2xl bg-slate-50">
      <header className="bg-white/80 backdrop-blur-md px-6 pt-10 pb-4 flex justify-between items-center border-b sticky top-0 z-10">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">HabitQuest</h1>
          <p className="text-[10px] text-indigo-500 font-bold uppercase tracking-widest">Master Consistency</p>
        </div>
        <button className="p-2 bg-slate-100 rounded-full text-slate-600 active:scale-95 transition-transform">
          <Settings className="w-5 h-5" />
        </button>
      </header>

      <main className="flex-1 overflow-y-auto px-4 py-6">
        {renderView()}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t px-6 py-3 flex justify-between items-center safe-area-bottom shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.1)]">
        {NAV_ITEMS.map(item => (
          <button
            key={item.id}
            onClick={() => setActiveView(item.id)}
            className={`flex flex-col items-center gap-1 transition-all flex-1 py-1 ${
              activeView === item.id ? 'text-indigo-600 scale-110' : 'text-slate-400 opacity-60'
            }`}
          >
            {item.icon}
            <span className="text-[9px] font-bold uppercase tracking-tighter">{item.label}</span>
          </button>
        ))}
        <button 
          onClick={() => setActiveView('add-habit')}
          className="absolute -top-7 left-1/2 -translate-x-1/2 w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-xl shadow-indigo-300 border-4 border-slate-50 active:scale-90 transition-all hover:bg-indigo-700"
        >
          <Plus className="w-8 h-8" />
        </button>
      </nav>
    </div>
  );
};

export default App;
