
import React, { useMemo } from 'react';
import { Habit, CheckIn } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LineChart, Line, CartesianGrid } from 'recharts';

interface Props {
  habits: Habit[];
  checkIns: CheckIn[];
}

const Stats: React.FC<Props> = ({ habits, checkIns }) => {
  const last7DaysData = useMemo(() => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const count = checkIns.filter(c => c.date === dateStr).length;
      days.push({
        date: d.toLocaleDateString(undefined, { weekday: 'short' }),
        fullDate: dateStr,
        count
      });
    }
    return days;
  }, [checkIns]);

  const habitCompletionRate = useMemo(() => {
    return habits.map(habit => {
      const count = checkIns.filter(c => c.habitId === habit.id).length;
      return {
        name: habit.name,
        count
      };
    }).sort((a, b) => b.count - a.count);
  }, [habits, checkIns]);

  if (habits.length === 0) {
    return <div className="text-center py-20 text-slate-400">Add habits to see statistics</div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">Performance</h3>
        <p className="text-sm text-slate-500">Your activity over the last 7 days</p>
      </div>

      {/* Weekly Activity Chart */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
        <h4 className="text-sm font-bold text-slate-700 mb-6 flex items-center justify-between">
          Weekly Consistency
          <span className="px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded text-[10px] uppercase">Daily completions</span>
        </h4>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={last7DaysData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <XAxis 
                dataKey="date" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 12, fill: '#94a3b8', fontWeight: 600 }}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 12, fill: '#94a3b8', fontWeight: 600 }}
              />
              <Tooltip 
                cursor={{ fill: '#f1f5f9' }}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                {last7DaysData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.count > 0 ? '#4f46e5' : '#e2e8f0'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Habits Comparison */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
        <h4 className="text-sm font-bold text-slate-700 mb-6">Habit Breakdown</h4>
        <div className="space-y-4">
          {habitCompletionRate.map((item, idx) => (
            <div key={idx}>
              <div className="flex justify-between text-xs font-bold text-slate-600 mb-1">
                <span>{item.name}</span>
                <span>{item.count} total</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-indigo-500 h-full rounded-full transition-all duration-1000"
                  style={{ width: `${Math.min((item.count / 30) * 100, 100)}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Stats;
