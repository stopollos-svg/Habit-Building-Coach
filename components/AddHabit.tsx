
import React, { useState } from 'react';
import { Habit } from '../types';
import { CATEGORIES } from '../constants';
import { X, ChevronLeft } from 'lucide-react';

interface Props {
  onAdd: (habit: Habit) => void;
  onCancel: () => void;
}

const AddHabit: React.FC<Props> = ({ onAdd, onCancel }) => {
  const [name, setName] = useState('');
  const [goal, setGoal] = useState('');
  const [category, setCategory] = useState<Habit['category']>('productivity');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !goal) return;

    const newHabit: Habit = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      goal,
      category,
      createdAt: Date.now(),
      color: 'bg-indigo-500' // Simple default
    };

    onAdd(newHabit);
  };

  return (
    <div className="space-y-8 pb-10">
      <div className="flex items-center gap-4">
        <button onClick={onCancel} className="p-2 -ml-2 text-slate-400">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h3 className="text-xl font-bold text-slate-800">New Habit</h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">Habit Name</label>
          <input 
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Morning Jogging"
            className="w-full px-4 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none font-medium"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">The Goal</label>
          <input 
            type="text"
            required
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder="e.g. 15 minutes everyday"
            className="w-full px-4 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none font-medium"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-3">Category</label>
          <div className="grid grid-cols-2 gap-3">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id as any)}
                className={`p-4 rounded-2xl border flex flex-col items-center gap-2 transition-all ${
                  category === cat.id 
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm' 
                    : 'border-slate-100 bg-white text-slate-500'
                }`}
              >
                <div className={`${cat.color} p-2 rounded-xl text-white`}>
                  {cat.icon}
                </div>
                <span className="text-xs font-bold">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="pt-4">
          <button 
            type="submit"
            className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-indigo-100 active:scale-[0.98] transition-all"
          >
            Create Habit
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddHabit;
