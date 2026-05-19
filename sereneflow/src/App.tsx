import React, { useState, useEffect } from 'react';
import Shell from './components/Shell';
import Dashboard from './components/Dashboard';
import Calendar from './components/Calendar';
import TodoList from './components/TodoList';
import MoodTracker from './components/MoodTracker';
import Habits from './components/Habits';
import Notes from './components/Notes';
import { Todo, Habit, Note, CalendarEvent, MoodEntry } from './types';

export default function App() {
  const [currentTab, setTab] = useState('dashboard');

  // Persistence logic
  const [todos, setTodos] = useState<Todo[]>(() => 
    JSON.parse(localStorage.getItem('sf_todos') || '[]')
  );
  const [habits, setHabits] = useState<Habit[]>(() => 
    JSON.parse(localStorage.getItem('sf_habits') || '[]')
  );
  const [notes, setNotes] = useState<Note[]>(() => 
    JSON.parse(localStorage.getItem('sf_notes') || '[]')
  );
  const [events, setEvents] = useState<CalendarEvent[]>(() => 
    JSON.parse(localStorage.getItem('sf_events') || '[]')
  );
  const [moods, setMoods] = useState<MoodEntry[]>(() => 
    JSON.parse(localStorage.getItem('sf_moods') || '[]')
  );

  useEffect(() => {
    localStorage.setItem('sf_todos', JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem('sf_habits', JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    localStorage.setItem('sf_notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem('sf_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('sf_moods', JSON.stringify(moods));
  }, [moods]);

  const renderContent = () => {
    switch (currentTab) {
      case 'dashboard':
        return <Dashboard todos={todos} habits={habits} moods={moods} />;
      case 'calendar':
        return <Calendar events={events} setEvents={setEvents} />;
      case 'todo':
        return <TodoList todos={todos} setTodos={setTodos} />;
      case 'notes':
        return <Notes notes={notes} setNotes={setNotes} />;
      case 'habits':
        return <Habits habits={habits} setHabits={setHabits} />;
      case 'wellness':
        return <MoodTracker moods={moods} setMoods={setMoods} />;
      default:
        return <Dashboard todos={todos} habits={habits} moods={moods} />;
    }
  };

  return (
    <div className="min-h-screen bg-cream">
      <Shell currentTab={currentTab} setTab={setTab}>
        {renderContent()}
      </Shell>
      {/* Mood Entry triggers on dashboard and can be expanded elsewhere */}
    </div>
  );
}
