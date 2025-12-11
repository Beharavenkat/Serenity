import React from 'react';
import { MOOD_CATEGORIES } from '../constants';
import { MoodCategory } from '../types';

interface MoodSelectorProps {
  onSelectMood: (mood: MoodCategory) => void;
  selectedMoodId: string | null;
}

const MoodSelector: React.FC<MoodSelectorProps> = ({ onSelectMood, selectedMoodId }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 max-w-5xl mx-auto">
      {MOOD_CATEGORIES.map((mood) => (
        <button
          key={mood.id}
          onClick={() => onSelectMood(mood)}
          className={`
            relative overflow-hidden group p-6 rounded-2xl transition-all duration-300
            flex flex-col items-center justify-center gap-3 text-center
            border border-white/10 hover:border-white/30 hover:scale-105 active:scale-95
            ${selectedMoodId === mood.id ? 'bg-white/20 ring-2 ring-white/50' : 'bg-white/5'}
          `}
        >
          <div className={`
            p-3 rounded-full bg-gradient-to-br ${mood.gradient} text-white shadow-lg
            group-hover:shadow-xl group-hover:shadow-${mood.gradient.split('-')[1]}-500/50 transition-all
          `}>
            {mood.icon}
          </div>
          <span className="font-medium text-sm md:text-base text-white/90 group-hover:text-white">
            {mood.label}
          </span>
          {/* Subtle shine effect */}
          <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent z-0 pointer-events-none"></div>
        </button>
      ))}
    </div>
  );
};

export default MoodSelector;
