import React, { useState } from 'react';
import { 
  Plus, 
  Trash2, 
  Calendar, 
  Tag,
  Circle,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Todo } from '../types';
import { cn } from '../lib/utils';

interface TodoListProps {
  todos: Todo[];
  setTodos: (todos: Todo[]) => void;
}

export default function TodoList({ todos, setTodos }: TodoListProps) {
  const [newTodo, setNewTodo] = useState('');
  const [deadline, setDeadline] = useState('');
  const [category, setCategory] = useState('');

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodo.trim()) return;

    const todo: Todo = {
      id: Date.now().toString(),
      text: newTodo,
      completed: false,
      deadline,
      category
    };

    setTodos([...todos, todo]);
    setNewTodo('');
    setDeadline('');
    setCategory('');
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const sortedTodos = [...todos].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    return 0;
  });

  return (
    <div className="space-y-10">
      <section className="space-y-1">
        <h2 className="text-3xl font-serif font-medium text-text-dark">Focus on what matters.</h2>
        <p className="text-text-muted italic">"Your mind is for having ideas, not holding them."</p>
      </section>

      <form onSubmit={addTodo} className="card-calm bg-white space-y-6">
        <input 
          type="text" 
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="What needs to be done?"
          className="input-calm text-lg border-none px-0 focus:ring-0 placeholder:text-border-earth"
        />
        <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-border-earth">
          <div className="flex items-center bg-cream-earth px-4 py-2 rounded-xl text-xs gap-2 border border-border-earth">
            <Calendar className="w-3.5 h-3.5 text-text-muted" />
            <input 
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="bg-transparent focus:outline-none text-text-main font-medium cursor-pointer"
            />
          </div>
          <div className="flex items-center bg-cream-earth px-4 py-2 rounded-xl text-xs gap-2 border border-border-earth">
            <Tag className="w-3.5 h-3.5 text-text-muted" />
            <input 
              type="text"
              placeholder="Tag"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="bg-transparent focus:outline-none text-text-main font-medium w-16"
            />
          </div>
          <button type="submit" className="btn-calm ml-auto">
            <Plus className="w-4 h-4" />
            Record Task
          </button>
        </div>
      </form>

      <div className="space-y-3">
        <AnimatePresence>
          {sortedTodos.map((todo) => (
            <motion.div
              key={todo.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className={cn(
                "group flex items-center p-5 rounded-2xl border transition-all duration-300",
                todo.completed 
                  ? "bg-sidebar-earth border-transparent opacity-60" 
                  : "bg-white border-border-earth shadow-sm hover:shadow-md"
              )}
            >
              <button 
                onClick={() => toggleTodo(todo.id)}
                className="flex-shrink-0 mr-5 transition-transform active:scale-90"
              >
                <div className={cn(
                  "w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all",
                  todo.completed ? "bg-primary-earth border-primary-earth" : "border-border-earth group-hover:border-primary-earth"
                )}>
                  {todo.completed && <CheckCircle2 className="w-4 h-4 text-white" />}
                </div>
              </button>
              
              <div className="flex-1 min-w-0 pr-4">
                <p className={cn(
                  "font-medium transition-all text-sm",
                  todo.completed ? "line-through text-text-muted" : "text-text-dark"
                )}>
                  {todo.text}
                </p>
                <div className="flex items-center gap-3 mt-1.5">
                  {todo.category && (
                    <span className="text-[9px] font-bold uppercase tracking-widest text-[#D98C71] bg-[#F9E6E0] px-2 py-0.5 rounded-full">
                      {todo.category}
                    </span>
                  )}
                  {todo.deadline && (
                    <span className="text-[9px] text-text-muted font-bold flex items-center gap-1 uppercase tracking-widest">
                      <Clock className="w-3 h-3" />
                      {todo.deadline}
                    </span>
                  )}
                </div>
              </div>

              <button 
                onClick={() => deleteTodo(todo.id)}
                className="opacity-0 group-hover:opacity-100 p-2 text-border-earth hover:text-secondary-earth transition-all"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {todos.length === 0 && (
          <div className="text-center py-24 bg-sidebar-earth/50 border border-dashed border-border-earth rounded-[2rem]">
            <p className="text-text-muted italic">Your list is clear. Savor this moment of peace.</p>
          </div>
        )}
      </div>
    </div>
  );
}
