
import React from 'react';
import { Badge } from '../types';

interface Props {
  badges: Badge[];
}

const BadgeGallery: React.FC<Props> = ({ badges }) => {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">Hall of Fame</h3>
        <p className="text-sm text-slate-500">Collect trophies by staying consistent</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {badges.map(badge => {
          const isUnlocked = !!badge.unlockedAt;
          return (
            <div 
              key={badge.id}
              className={`bg-white p-6 rounded-3xl border text-center flex flex-col items-center gap-3 transition-all ${
                isUnlocked 
                  ? 'border-indigo-100 shadow-md' 
                  : 'border-slate-100 grayscale opacity-40'
              }`}
            >
              <div className="text-4xl">{badge.icon}</div>
              <div>
                <h4 className="font-bold text-slate-800 text-sm">{badge.name}</h4>
                <p className="text-[10px] text-slate-500 leading-tight mt-1">{badge.description}</p>
              </div>
              {isUnlocked && (
                <div className="mt-1 px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-full text-[9px] font-bold">
                  UNLOCKED
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BadgeGallery;
