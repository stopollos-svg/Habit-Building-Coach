
import React, { useState, useEffect } from 'react';
import { Habit, CheckIn, HabitStreak } from '../types';
import { getCoachAdvice, getHabitSuggestions, generateCoachSpeech } from '../services/geminiService';
import { Sparkles, MessageCircle, Bot, Send, BrainCircuit, Loader2, Play, Volume2 } from 'lucide-react';

interface Props {
  habits: Habit[];
  checkIns: CheckIn[];
  calculateStreak: (id: string) => HabitStreak;
}

// Utility functions for audio handling as per prompt rules
function decodeBase64(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

const AICoach: React.FC<Props> = ({ habits, checkIns, calculateStreak }) => {
  const [advice, setAdvice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [audioLoading, setAudioLoading] = useState(false);
  const [suggestionLoading, setSuggestionLoading] = useState(false);
  const [goalInput, setGoalInput] = useState('');
  const [suggestions, setSuggestions] = useState<any[]>([]);

  useEffect(() => {
    if (habits.length > 0 && !advice) {
      loadInitialAdvice();
    }
  }, [habits]);

  const loadInitialAdvice = async () => {
    setLoading(true);
    const activeHabit = habits[0];
    const streak = calculateStreak(activeHabit.id);
    const result = await getCoachAdvice(activeHabit.name, streak.current);
    setAdvice(result || "Every small step today builds the giant you'll become tomorrow.");
    setLoading(false);
  };

  const handleListen = async () => {
    if (!advice) return;
    setAudioLoading(true);
    try {
      const base64Audio = await generateCoachSpeech(advice);
      if (base64Audio) {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
        const decoded = decodeBase64(base64Audio);
        const audioBuffer = await decodeAudioData(decoded, audioCtx, 24000, 1);
        const source = audioCtx.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(audioCtx.destination);
        source.start();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setAudioLoading(false);
    }
  };

  const handleSuggest = async () => {
    if (!goalInput) return;
    setSuggestionLoading(true);
    const result = await getHabitSuggestions(goalInput);
    setSuggestions(result);
    setSuggestionLoading(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-1">AI Coach</h3>
        <p className="text-sm text-slate-500">Tailored psychology-based guidance</p>
      </div>

      <div className="bg-indigo-600 rounded-3xl p-6 text-white shadow-xl shadow-indigo-100 relative overflow-hidden group">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-indigo-200" />
            <span className="text-[10px] font-bold text-indigo-200 uppercase tracking-widest">Mental Framework</span>
          </div>
          <button 
            onClick={handleListen}
            disabled={audioLoading || loading}
            className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-xl flex items-center justify-center transition-all active:scale-90 disabled:opacity-50"
          >
            {audioLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Volume2 className="w-5 h-5" />}
          </button>
        </div>
        
        {loading ? (
          <div className="flex items-center gap-2 text-indigo-200 py-4">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span className="text-sm font-medium">Synthesizing advice...</span>
          </div>
        ) : (
          <p className="text-white font-medium text-lg leading-snug">
            "{advice}"
          </p>
        )}
      </div>

      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
        <div className="flex items-center gap-2 mb-1">
          <BrainCircuit className="w-5 h-5 text-indigo-500" />
          <h4 className="text-sm font-bold text-slate-800">Habit Architecture</h4>
        </div>
        <p className="text-xs text-slate-500">I'll deconstruct any ambition into daily actions.</p>
        
        <div className="relative">
          <textarea
            value={goalInput}
            onChange={(e) => setGoalInput(e.target.value)}
            placeholder="I want to learn to code and get fit..."
            className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-indigo-500 min-h-[100px] resize-none placeholder:text-slate-400"
          />
          <button 
            onClick={handleSuggest}
            disabled={suggestionLoading || !goalInput}
            className="absolute bottom-3 right-3 w-10 h-10 bg-indigo-600 text-white rounded-xl shadow-lg flex items-center justify-center disabled:opacity-50 transition-all hover:bg-indigo-700"
          >
            {suggestionLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-4 h-4" />}
          </button>
        </div>

        {suggestions.length > 0 && (
          <div className="pt-2 space-y-3">
            <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Plan Breakdown</h5>
            {suggestions.map((s, idx) => (
              <div key={idx} className="p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100/50 group hover:bg-indigo-50 transition-colors">
                <h6 className="font-bold text-indigo-900 text-sm">{s.name}</h6>
                <p className="text-xs text-indigo-700/70 mt-1 font-medium">{s.goal}</p>
                <p className="text-[10px] text-slate-400 italic mt-2 border-t border-indigo-200/30 pt-2">{s.reason}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AICoach;
