import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Calendar as CalendarIcon, 
  ListTodo, 
  NotebookPen, 
  Sparkles, 
  Heart,
  Smile,
  ChevronRight,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

// State and types from external files would be imported here
// For now, I'll define internal navigation

interface ShellProps {
  currentTab: string;
  setTab: (tab: string) => void;
  children: React.ReactNode;
}

export default function Shell({ currentTab, setTab, children }: ShellProps) {
  const tabs = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'calendar', label: 'Calendar', icon: CalendarIcon },
    { id: 'todo', label: 'To-Do Lists', icon: ListTodo },
    { id: 'notes', label: 'Notes', icon: NotebookPen },
    { id: 'habits', label: 'Habit Tracker', icon: Heart },
    { id: 'wellness', label: 'Wellness', icon: Smile },
  ];

  return (
    <div className="flex h-screen bg-cream-earth overflow-hidden text-text-main">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-72 bg-sidebar-earth border-r border-border-earth p-8">
        <div className="flex items-center gap-3 mb-12 px-2">
          <div className="w-10 h-10 rounded-2xl bg-primary-earth flex items-center justify-center shadow-sm">
            <Sparkles className="text-white w-6 h-6" />
          </div>
          <h1 className="font-sans text-xl font-bold tracking-tight text-text-dark">Nara</h1>
        </div>

        <nav className="flex-1 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setTab(tab.id)}
              className={cn(
                "w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group text-sm",
                currentTab === tab.id 
                  ? "bg-[#EAE5D8] text-text-dark font-semibold shadow-none" 
                  : "text-text-muted hover:bg-[#F2EFE9] hover:text-text-dark"
              )}
            >
              <tab.icon className={cn("w-[18px] h-[18px]", currentTab === tab.id ? "text-text-dark" : "text-text-muted group-hover:text-text-dark")} />
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto p-5 bg-gradient-to-br from-[#D98C71] to-[#C07259] rounded-2xl text-white shadow-lg relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-white/10 rounded-full transition-transform group-hover:scale-110"></div>
          <p className="text-[10px] font-bold uppercase tracking-widest mb-1 opacity-90">Premium</p>
          <p className="text-sm leading-snug mb-4">Unlock Personal Wellness Tips & Advice.</p>
          <button className="w-full bg-white text-[#C07259] py-2 rounded-xl font-bold text-xs shadow-sm transition-transform active:scale-95">
            Upgrade Now
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        <header className="h-16 flex md:hidden items-center justify-between px-6 bg-sidebar-earth border-b border-border-earth">
           <h1 className="font-sans text-xl font-bold tracking-tight text-text-dark">Nara</h1>
           <Sparkles className="w-6 h-6 text-primary-earth" />
        </header>

        <div className="flex-1 overflow-y-auto p-8 md:p-10 pb-24 md:pb-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="max-w-6xl mx-auto"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile Nav */}
        <nav className="md:hidden fixed bottom-6 left-6 right-6 bg-white/90 backdrop-blur-xl border border-border-earth rounded-3xl shadow-lg flex justify-around p-2 items-center z-50">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setTab(tab.id)}
              className={cn(
                "flex flex-col items-center justify-center w-12 h-12 rounded-xl transition-all",
                currentTab === tab.id ? "bg-primary-earth text-white shadow-sm" : "text-text-muted"
              )}
            >
              <tab.icon className="w-5 h-5" />
            </button>
          ))}
        </nav>
      </main>
    </div>
  );
}
