import React, { useState } from 'react';
import { 
  Smile, 
  Meh, 
  Frown, 
  Heart,
  TrendingUp,
  History,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MoodEntry } from '../types';
import { cn } from '../lib/utils';
import { format } from 'date-fns';

interface MoodTrackerProps {
  moods: MoodEntry[];
  setMoods: (moods: MoodEntry[]) => void;
}

const moodOptions = [
  { value: 'terrible', icon: Frown, label: 'Terrible', color: 'text-rose-500', bg: 'bg-rose-50' },
  { value: 'bad', icon: Frown, label: 'Bad', color: 'text-orange-500', bg: 'bg-orange-50' },
  { value: 'neutral', icon: Meh, label: 'Neutral', color: 'text-slate-400', bg: 'bg-slate-50' },
  { value: 'good', icon: Smile, label: 'Good', color: 'text-blue-500', bg: 'bg-blue-50' },
  { value: 'great', icon: Heart, label: 'Great', color: 'text-emerald-500', bg: 'bg-emerald-50' },
];

export default function MoodTracker({ moods, setMoods }: MoodTrackerProps) {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [note, setNote] = useState('');

  const submitMood = () => {
    if (!selectedMood) return;
    const today = format(new Date(), 'yyyy-MM-dd');
    const existingIndex = moods.findIndex(m => m.date === today);
    
    const newEntry: MoodEntry = {
      date: today,
      mood: selectedMood as any,
      note
    };

    if (existingIndex >= 0) {
      const updated = [...moods];
      updated[existingIndex] = newEntry;
      setMoods(updated);
    } else {
      setMoods([...moods, newEntry]);
    }
    
    setSelectedMood(null);
    setNote('');
  };

  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-3xl font-serif italic font-bold mb-2">How are you feeling?</h2>
        <p className="text-slate-500">Your well-being is our priority.</p>
      </section>

      <div className="card-calm p-8 bg-white space-y-8">
        <div className="flex justify-around gap-4 flex-wrap">
          {moodOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => setSelectedMood(option.value)}
              className={cn(
                "flex flex-col items-center gap-3 w-20 py-4 rounded-3xl transition-all duration-300",
                selectedMood === option.value 
                  ? `${option.bg} ring-2 ring-slate-100 shadow-sm` 
                  : "hover:bg-slate-50"
              )}
            >
              <option.icon className={cn("w-8 h-8", option.color)} />
              <span className="text-xs font-semibold text-slate-600">{option.label}</span>
            </button>
          ))}
        </div>

        <AnimatePresence>
          {selectedMood && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="space-y-4 overflow-hidden"
            >
              <textarea
                placeholder="What's making you feel this way? (Optional)"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="input-calm h-24 resize-none pt-4"
              />
              <button onClick={submitMood} className="btn-calm w-full justify-center py-4">
                Record Entry
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card-calm p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            Reflection History
          </h3>
          <div className="space-y-4">
            {moods.slice(-5).reverse().map((m, i) => {
              const opt = moodOptions.find(o => o.value === m.mood);
              return (
                <div key={i} className="flex items-center gap-4 p-3 bg-slate-50 rounded-2xl">
                  <div className={cn("p-2 rounded-xl", opt?.bg)}>
                    {opt && <opt.icon className={cn("w-5 h-5", opt.color)} />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{m.date}</p>
                    <p className="text-sm font-medium text-slate-700 truncate">{m.note || 'No notes added'}</p>
                  </div>
                </div>
              );
            })}
            {moods.length === 0 && <p className="text-sm text-slate-400 italic text-center py-10">Start recording to see patterns.</p>}
          </div>
        </div>

        <div className="card-calm p-6 flex flex-col items-center justify-center text-center space-y-4">
           <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center">
             <Sparkles className="w-8 h-8 text-rose-400" />
           </div>
           <h3 className="font-serif italic font-bold text-xl">Balance is key.</h3>
           <p className="text-sm text-slate-500 px-6">
             Your moods are data points on the map of your journey. Treat yourself with kindness today.
           </p>
        </div>
      </div>
    </div>
  );
}
