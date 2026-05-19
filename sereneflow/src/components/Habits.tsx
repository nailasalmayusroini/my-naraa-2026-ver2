import React, { useState } from 'react';
import { 
  Plus, 
  Flame, 
  CheckCircle2, 
  History,
  Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Habit } from '../types';
import { cn } from '../lib/utils';
import { format, isSameDay } from 'date-fns';

interface HabitsProps {
  habits: Habit[];
  setHabits: (habits: Habit[]) => void;
}

export default function Habits({ habits, setHabits }: HabitsProps) {
  const [newName, setNewName] = useState('');

  const addHabit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    const habit: Habit = {
      id: Date.now().toString(),
      name: newName,
      streak: 0,
      completedDays: []
    };

    setHabits([...habits, habit]);
    setNewName('');
  };

  const toggleHabit = (id: string) => {
    const today = format(new Date(), 'yyyy-MM-dd');
    setHabits(habits.map(h => {
      if (h.id === id) {
        const isCompleted = h.completedDays.includes(today);
        let newCompletedDays = [...h.completedDays];
        
        if (isCompleted) {
          newCompletedDays = newCompletedDays.filter(d => d !== today);
        } else {
          newCompletedDays.push(today);
        }

        return { ...h, completedDays: newCompletedDays };
      }
      return h;
    }));
  };

  const deleteHabit = (id: string) => {
    setHabits(habits.filter(h => h.id !== id));
  };

  return (
    <div className="space-y-10">
      <section className="space-y-1">
        <h2 className="text-3xl font-serif font-medium text-text-dark">Build your best self.</h2>
        <p className="text-text-muted italic">"Consistency is the secret ingredient."</p>
      </section>

      <form onSubmit={addHabit} className="flex gap-4">
        <input 
          type="text" 
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="New daily habit..."
          className="input-calm"
        />
        <button type="submit" className="btn-calm whitespace-nowrap">
          <Plus className="w-4 h-4" />
          Create
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {habits.map((habit) => {
          const today = format(new Date(), 'yyyy-MM-dd');
          const isCompleted = habit.completedDays.includes(today);

          return (
            <motion.div 
              key={habit.id}
              layout
              className="card-calm flex items-center justify-between group"
            >
              <div className="flex items-center gap-5">
                <button 
                  onClick={() => toggleHabit(habit.id)}
                  className={cn(
                    "w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300",
                    isCompleted ? "bg-[#EAF2E9] text-primary-earth shadow-inner" : "bg-sidebar-earth text-border-earth hover:text-text-muted"
                  )}
                >
                  <CheckCircle2 className={cn("w-7 h-7", isCompleted ? "scale-110" : "scale-100")} />
                </button>
                <div>
                  <h3 className="font-semibold text-text-dark text-lg">{habit.name}</h3>
                  <div className="flex items-center gap-1.5 text-text-muted mt-0.5">
                    <Flame className={cn("w-3.5 h-3.5", habit.streak > 0 ? "text-secondary-earth" : "opacity-30")} />
                    <span className="text-[10px] font-bold uppercase tracking-widest">{habit.streak} day streak</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => deleteHabit(habit.id)}
                className="opacity-0 group-hover:opacity-100 p-2 text-border-earth hover:text-secondary-earth transition-all"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </div>

      {habits.length === 0 && (
        <div className="text-center py-24 bg-sidebar-earth/50 border border-dashed border-border-earth rounded-[2rem]">
          <p className="text-text-muted italic">No habits tracked yet. Start small.</p>
        </div>
      )}
    </div>
  );
}
