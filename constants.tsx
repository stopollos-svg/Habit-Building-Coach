
import React from 'react';
import { Heart, Book, Zap, Sparkles, Award, TrendingUp, Layout, MessageCircle, Plus } from 'lucide-react';

export const CATEGORIES = [
  { id: 'health', name: 'Health', icon: <Heart className="w-5 h-5" />, color: 'bg-rose-500' },
  { id: 'productivity', name: 'Focus', icon: <Zap className="w-5 h-5" />, color: 'bg-amber-500' },
  { id: 'learning', name: 'Study', icon: <Book className="w-5 h-5" />, color: 'bg-indigo-500' },
  { id: 'mindfulness', name: 'Zen', icon: <Sparkles className="w-5 h-5" />, color: 'bg-emerald-500' },
] as const;

export const INITIAL_BADGES = [
  { id: 'starter', name: 'First Step', description: 'Create your first habit', icon: '🌱' },
  { id: 'streak-3', name: 'Consistent', description: 'Reach a 3-day streak', icon: '🔥' },
  { id: 'streak-7', name: 'Unstoppable', description: 'Reach a 7-day streak', icon: '🏆' },
  { id: 'multi-tasker', name: 'Master', description: 'Complete 3 habits in one day', icon: '🎯' },
];

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Home', icon: <Layout className="w-6 h-6" /> },
  { id: 'stats', label: 'Stats', icon: <TrendingUp className="w-6 h-6" /> },
  { id: 'ai-coach', label: 'Coach', icon: <MessageCircle className="w-6 h-6" /> },
  { id: 'badges', label: 'Awards', icon: <Award className="w-6 h-6" /> },
] as const;
