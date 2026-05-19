import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  StickyNote, 
  Trash2,
  Maximize2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Note } from '../types';
import { cn } from '../lib/utils';
import { format } from 'date-fns';

interface NotesProps {
  notes: Note[];
  setNotes: (notes: Note[]) => void;
}

export default function Notes({ notes, setNotes }: NotesProps) {
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const addNote = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: 'Untitled Note',
      content: '',
      updatedAt: new Date().toISOString()
    };
    setNotes([newNote, ...notes]);
    setActiveNoteId(newNote.id);
  };

  const updateNote = (id: string, updates: Partial<Note>) => {
    setNotes(notes.map(n => n.id === id ? { ...n, ...updates, updatedAt: new Date().toISOString() } : n));
  };

  const deleteNote = (id: string) => {
    setNotes(notes.filter(n => n.id !== id));
    if (activeNoteId === id) setActiveNoteId(null);
  };

  const filteredNotes = notes.filter(n => 
    n.title.toLowerCase().includes(search.toLowerCase()) || 
    n.content.toLowerCase().includes(search.toLowerCase())
  );

  const activeNote = notes.find(n => n.id === activeNoteId);

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-full max-h-[calc(100vh-140px)]">
      {/* Sidebar - Note List */}
      <div className="md:col-span-4 flex flex-col gap-4 overflow-hidden">
        <section>
          <h2 className="text-3xl font-serif italic font-bold mb-2">Thoughts & Ideas.</h2>
          <p className="text-slate-500">A garden for your mind.</p>
        </section>

        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none transition-colors group-focus-within:text-slate-600" />
          <input 
            type="text" 
            placeholder="Search notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-calm pl-11 bg-white"
          />
        </div>

        <button onClick={addNote} className="btn-calm w-full justify-center py-4 bg-slate-900">
          <Plus className="w-4 h-4" />
          New Note
        </button>

        <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-thin">
          {filteredNotes.map((note) => (
            <button
              key={note.id}
              onClick={() => setActiveNoteId(note.id)}
              className={cn(
                "w-full text-left p-4 rounded-2xl border transition-all duration-300 group relative",
                activeNoteId === note.id 
                  ? "bg-white border-slate-200 shadow-sm" 
                  : "bg-white/40 border-slate-100 hover:bg-white/60"
              )}
            >
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-semibold text-slate-800 truncate pr-6">{note.title || 'Untitled'}</h3>
                <StickyNote className="w-4 h-4 text-slate-300" />
              </div>
              <p className="text-xs text-slate-500 truncate mb-2">{note.content || 'Empty note...'}</p>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{format(new Date(note.updatedAt), 'MMM dd')}</p>
              
              <button 
                onClick={(e) => { e.stopPropagation(); deleteNote(note.id); }}
                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 p-1.5 text-slate-300 hover:text-rose-500 transition-all"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </button>
          ))}
        </div>
      </div>

      {/* Editor */}
      <div className="md:col-span-8 flex flex-col bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden min-h-[400px]">
        {activeNote ? (
          <div className="flex flex-col h-full p-8">
            <input 
              type="text"
              value={activeNote.title}
              onChange={(e) => updateNote(activeNote.id, { title: e.target.value })}
              className="text-4xl font-serif italic font-bold border-none focus:outline-none mb-6 placeholder-slate-200"
              placeholder="Title..."
            />
            <div className="flex-1 overflow-hidden relative">
              <textarea 
                value={activeNote.content}
                onChange={(e) => updateNote(activeNote.id, { content: e.target.value })}
                className="w-full h-full text-lg text-slate-700 leading-relaxed border-none focus:outline-none resize-none placeholder-slate-200"
                placeholder="Start writing your thoughts..."
              />
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-10 text-center">
            <div className="w-20 h-20 rounded-full bg-slate-50 flex items-center justify-center mb-4">
              <StickyNote className="w-10 h-10 opacity-20" />
            </div>
            <p className="font-medium">No note selected</p>
            <p className="text-sm">Choose an existing note or create a new one to begin.</p>
          </div>
        )}
      </div>
    </div>
  );
}
