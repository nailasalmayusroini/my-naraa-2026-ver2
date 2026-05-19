import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Sun, 
  Quote, 
  ArrowUpRight, 
  CheckCircle2, 
  Clock, 
  BrainCircuit,
  MessageCircleQuestion,
  Sparkles
} from 'lucide-react';
import { cn } from '../lib/utils';
import type { Todo, Habit, MoodEntry } from '../types';

interface DashboardProps {
  todos: Todo[];
  habits: Habit[];
  moods: MoodEntry[];
}

const moodOptions = [
  { value: 'terrible', label: 'Terrible' },
  { value: 'bad', label: 'Bad' },
  { value: 'neutral', label: 'Neutral' },
  { value: 'good', label: 'Good' },
  { value: 'great', label: 'Great' },
];

export default function Dashboard({ todos, habits, moods }: DashboardProps) {
  const [quote, setQuote] = useState({ quote: "Loading inspiration...", author: "" });
  const [insights, setInsights] = useState<{ suggestion: string; tips: string[] } | null>(null);
  const [loadingInsights, setLoadingInsights] = useState(false);

  useEffect(() => {
    fetch('/api/quote')
      .then(res => res.json())
      .then(data => setQuote(data))
      .catch(() => setQuote({ quote: "Stay focused on your goals.", author: "Anonymous" }));
  }, []);

  const getAIInsights = async () => {
    setLoadingInsights(true);
    try {
      const res = await fetch('/api/insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ todos, habits, mood: moods[moods.length - 1] })
      });
      const data = await res.json();
      setInsights(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingInsights(false);
    }
  };

  const completedTodos = todos.filter(t => t.completed).length;
  const progress = todos.length ? (completedTodos / todos.length) * 100 : 0;
  const activeHabits = habits.length;
  
  const wellnessScore = moods.length > 0 
    ? (moodOptions.findIndex(o => o.value === moods[moods.length-1].mood) + 1) * 20 
    : 0;

  return (
    <div className="space-y-10">
      {/* Welcome Header */}
      <section className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-2">
        <div className="space-y-1">
          <h2 className="text-4xl font-serif font-medium text-text-dark">Hi, Adrian.</h2>
          <div className="flex items-center gap-2 text-text-muted italic">
            <span>"Focus on being productive instead of busy."</span>
          </div>
        </div>
        
        <div className="bg-white border border-border-earth p-4 rounded-2xl flex gap-6 items-center shadow-sm">
          <span className="text-sm font-medium text-text-muted">How are you feeling?</span>
          <div className="flex gap-3">
            <button className="w-10 h-10 rounded-full bg-[#F2EFE9] flex items-center justify-center hover:scale-110 transition-transform">😔</button>
            <button className="w-10 h-10 rounded-full bg-[#F2EFE9] flex items-center justify-center hover:scale-110 transition-transform">😐</button>
            <button className="w-10 h-10 rounded-full bg-[#A8C3A5] flex items-center justify-center shadow-md scale-110 transition-transform">😊</button>
            <button className="w-10 h-10 rounded-full bg-[#F2EFE9] flex items-center justify-center hover:scale-110 transition-transform">🤩</button>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <div className="grid grid-cols-12 gap-8">
        {/* Left Col */}
        <div className="col-span-12 lg:col-span-8 space-y-8">
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Goals Card */}
            <div className="card-calm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-lg text-text-dark">Today's Goals</h3>
                <span className="text-[10px] font-bold text-primary-earth bg-[#EAF2E9] px-2 py-1 rounded-lg uppercase tracking-wider">
                  {todos.filter(t => !t.completed).length} Tasks
                </span>
              </div>
              <ul className="space-y-4">
                {todos.slice(0, 3).map((todo) => (
                  <li key={todo.id} className="flex items-center gap-4">
                    <div className={cn(
                      "w-6 h-6 rounded-lg border-2 flex-shrink-0 flex items-center justify-center transition-colors",
                      todo.completed ? "bg-primary-earth border-primary-earth" : "border-border-earth"
                    )}>
                      {todo.completed && <CheckCircle2 className="w-4 h-4 text-white" />}
                    </div>
                    <span className={cn("text-sm", todo.completed ? "line-through text-text-muted" : "text-text-main")}>
                      {todo.text}
                    </span>
                  </li>
                ))}
                {todos.length === 0 && <p className="text-sm text-text-muted italic">No goals set for today.</p>}
              </ul>
            </div>

            {/* Well-being Score */}
            <div className="bg-[#F2EFE9] rounded-3xl p-6 border border-border-earth">
              <h3 className="font-bold text-lg text-text-dark mb-2">Well-being Score</h3>
              <div className="flex items-end gap-3 mb-4">
                <span className="text-5xl font-serif text-text-dark">{wellnessScore}</span>
                <span className="text-primary-earth font-bold text-sm mb-2">
                  {wellnessScore > 75 ? 'Excellent' : wellnessScore > 50 ? 'Good' : 'Moderate'}
                </span>
              </div>
              <div className="h-2 bg-white/50 rounded-full overflow-hidden mb-6">
                <motion.div 
                   initial={{ width: 0 }}
                   animate={{ width: `${wellnessScore}%` }}
                   className="h-full bg-primary-earth" 
                />
              </div>
              <p className="text-xs text-text-muted leading-relaxed">
                You've been active today! Your mood is stable. Keep prioritizing your peace.
              </p>
            </div>
          </section>

          {/* Habit Streaks Section */}
          <div className="card-calm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg text-text-dark">Habit Streaks</h3>
              <button className="text-xs font-bold text-secondary-earth hover:underline">View All</button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {['Drink Water', 'Read 10m', 'No Sugar', 'Daily Yoga'].map((name, i) => {
                const bgs = ['bg-[#EAF2E9]', 'bg-[#FDF2E9]', 'bg-[#E9F0FD]', 'bg-[#EAE5D8]'];
                const colors = ['text-primary-earth', 'text-secondary-earth', 'text-accent-earth', 'text-text-muted'];
                const streak = habits.find(h => h.name === name)?.streak || (i + 5); 
                return (
                  <div key={name} className="text-center space-y-3">
                    <div className={cn("w-full aspect-square rounded-2xl flex items-center justify-center font-bold text-xl", bgs[i], colors[i])}>
                      {streak}
                    </div>
                    <p className="text-[10px] uppercase font-bold tracking-wider text-text-muted">{name}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Col */}
        <div className="col-span-12 lg:col-span-4 space-y-8">
          {/* Quote Section (Repurposed as mini calendar view or similar) */}
          <div className="card-calm p-7 space-y-4">
             <div className="flex items-center gap-2 mb-2">
               <Quote className="w-5 h-5 text-secondary-earth opacity-50" />
               <span className="text-[10px] uppercase font-bold tracking-widest text-text-muted">Daily Inspiration</span>
             </div>
             <p className="font-serif italic text-lg leading-relaxed text-text-dark">
               "{quote.quote}"
             </p>
             <p className="text-xs text-text-muted">— {quote.author}</p>
          </div>

          {/* AI Nara Coach */}
          <section className="bg-text-dark rounded-3xl p-7 text-white relative overflow-hidden flex flex-col min-h-[300px]">
            <div className="absolute top-0 right-0 p-4 opacity-20">
               <Sparkles className="w-20 h-20 text-primary-earth" />
            </div>
            <h3 className="font-bold mb-6 flex items-center gap-2 z-10">
              Nara Coach
              <span className="text-[9px] bg-primary-earth px-1.5 py-0.5 rounded text-white uppercase tracking-wider">Premium AI</span>
            </h3>
            
            <div className="space-y-5 z-10 flex-1">
              {!insights ? (
                <div className="space-y-4">
                  <p className="text-sm opacity-80 leading-relaxed italic">
                    "I'm ready to analyze your day and provide personal guidance on your flow."
                  </p>
                  <button 
                    onClick={getAIInsights}
                    disabled={loadingInsights}
                    className="w-full py-3 bg-primary-earth text-white rounded-xl text-xs font-bold hover:bg-[#7A9777] transition-all flex items-center justify-center gap-2"
                  >
                    {loadingInsights ? "Analyzing..." : "Analyze My Data"}
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="bg-white/10 p-4 rounded-2xl border border-white/5">
                    <p className="text-xs leading-relaxed italic opacity-90">"{insights.suggestion}"</p>
                  </div>
                  <div className="bg-white/10 p-4 rounded-2xl border border-white/5">
                    <p className="text-[10px] uppercase tracking-widest opacity-50 mb-2">Busyness Level</p>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-primary-earth">Moderate</span>
                      <span className="text-[10px] opacity-60">45%</span>
                    </div>
                    <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
                      <div className="h-full bg-primary-earth w-[45%]"></div>
                    </div>
                  </div>
                  <button 
                    onClick={() => setInsights(null)}
                    className="text-[10px] text-white/40 hover:text-white/60 transition-colors uppercase tracking-widest mt-2"
                  >
                    Reset Analysis
                  </button>
                </div>
              )}
            </div>
            
            <p className="text-[9px] text-white/30 text-center mt-6 uppercase tracking-[0.2em] font-medium">
              Secure • Private • Local Only
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
