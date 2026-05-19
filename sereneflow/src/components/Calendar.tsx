import React, { useState } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Plus,
  MoreVertical
} from 'lucide-react';
import { 
  format, 
  addMonths, 
  subMonths, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  isSameMonth, 
  isSameDay, 
  addDays,
  eachDayOfInterval
} from 'date-fns';
import { CalendarEvent } from '../types';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface CalendarProps {
  events: CalendarEvent[];
  setEvents: (events: CalendarEvent[]) => void;
}

export default function Calendar({ events, setEvents }: CalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const calendarDays = eachDayOfInterval({ start: startDate, end: endDate });

  const getDayEvents = (day: Date) => {
    return events.filter(e => isSameDay(new Date(e.date), day));
  };

  return (
    <div className="space-y-8">
      <section className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-serif italic font-bold">{format(currentMonth, 'MMMM yyyy')}</h2>
          <p className="text-slate-500">Find your rhythm with time.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={prevMonth} className="p-2 hover:bg-white rounded-full transition-colors">
            <ChevronLeft className="w-5 h-5 text-slate-600" />
          </button>
          <button onClick={nextMonth} className="p-2 hover:bg-white rounded-full transition-colors">
            <ChevronRight className="w-5 h-5 text-slate-600" />
          </button>
        </div>
      </section>

      <div className="card-calm overflow-hidden bg-white">
        <div className="grid grid-cols-7 border-b border-slate-50">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
            <div key={d} className="py-2 text-center text-[10px] font-bold uppercase tracking-widest text-slate-400">
              {d}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7">
          {calendarDays.map((day, i) => {
            const dayEvents = getDayEvents(day);
            const isToday = isSameDay(day, new Date());
            const isSelected = isSameDay(day, selectedDate);
            const isCurrentMonth = isSameMonth(day, monthStart);

            return (
              <div 
                key={i} 
                className={cn(
                  "min-h-[100px] p-2 border-r border-b border-slate-50 flex flex-col group transition-colors",
                  !isCurrentMonth ? "bg-slate-50/50" : "bg-white",
                  isSelected && "bg-blue-50/30"
                )}
                onClick={() => setSelectedDate(day)}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className={cn(
                    "text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full transition-colors",
                    isToday ? "bg-slate-900 text-white" : "text-slate-600",
                    !isCurrentMonth && "text-slate-300"
                  )}>
                    {format(day, 'd')}
                  </span>
                  <button className="opacity-0 group-hover:opacity-100 p-1 text-slate-400">
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
                <div className="flex-1 space-y-1">
                  {dayEvents.slice(0, 3).map((event) => (
                    <div 
                      key={event.id}
                      className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 truncate font-medium border-l-2 border-slate-400"
                    >
                      {event.title}
                    </div>
                  ))}
                  {dayEvents.length > 3 && (
                    <p className="text-[9px] text-slate-400 pl-1">+{dayEvents.length - 3} more</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="card-calm p-6 bg-white">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-slate-900" />
          Schedule for {format(selectedDate, 'PP')}
        </h3>
        <div className="space-y-3">
          {getDayEvents(selectedDate).length > 0 ? getDayEvents(selectedDate).map(e => (
            <div key={e.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl">
              <span className="text-sm font-medium">{e.title}</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{e.type}</span>
            </div>
          )) : (
            <div className="text-center py-6">
              <p className="text-sm text-slate-400 italic">No events planned for this day.</p>
              <button className="mt-2 text-xs font-bold text-slate-900 underline underline-offset-4">
                Add Something
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
