import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Cat } from 'lucide-react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { supabase } from './lib/supabase';
import Header from './components/Header';
import TodoInput from './components/TodoInput';
import TodoItem from './components/TodoItem';
import FilterTabs from './components/FilterTabs';

export default function App() {
  const [todos, setTodos] = useLocalStorage('meowdo_todos', []);
  const [filter, setFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const prevCompletedAll = useRef(false);

  const totalCount = todos.length;
  const completedCount = todos.filter((t) => t.completed).length;

  useEffect(() => {
    if (!supabase) return;
    let cancelled = false;
    supabase
      .from('todos')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (!cancelled && !error && data) {
          setTodos(data);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [setTodos]);

  useEffect(() => {
    const allDone = totalCount > 0 && completedCount === totalCount;
    if (allDone && !prevCompletedAll.current) {
      confetti({
        particleCount: 60,
        spread: 65,
        origin: { y: 0.7 },
        colors: ['#F29F67', '#88C9A1', '#FAD2B4'],
      });
    }
    prevCompletedAll.current = allDone;
  }, [totalCount, completedCount]);

  const addTodo = async ({ text, priority, deadline }) => {
    const newTodo = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
      text,
      priority,
      deadline,
      completed: false,
      createdAt: Date.now(),
    };
    setTodos((prev) => [newTodo, ...prev]);

    if (supabase) {
      await supabase.from('todos').insert([
        {
          id: newTodo.id,
          text: newTodo.text,
          priority: newTodo.priority,
          deadline: newTodo.deadline || '',
          completed: false,
        },
      ]);
    }
  };

  const toggleTodo = async (id) => {
    const target = todos.find((t) => t.id === id);
    if (!target) return;
    const nextCompleted = !target.completed;
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: nextCompleted } : t))
    );

    if (supabase) {
      await supabase
        .from('todos')
        .update({ completed: nextCompleted })
        .eq('id', id);
    }
  };

  const deleteTodo = async (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
    if (supabase) {
      await supabase.from('todos').delete().eq('id', id);
    }
  };

  const editTodo = async (id, newText) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: newText } : t))
    );
    if (supabase) {
      await supabase.from('todos').update({ text: newText }).eq('id', id);
    }
  };

  const clearCompleted = async () => {
    const completedIds = todos.filter((t) => t.completed).map((t) => t.id);
    setTodos((prev) => prev.filter((t) => !t.completed));
    if (supabase && completedIds.length > 0) {
      await supabase.from('todos').delete().in('id', completedIds);
    }
  };

  const filteredTodos = todos.filter((t) => {
    if (filter === 'active' && t.completed) return false;
    if (filter === 'completed' && !t.completed) return false;
    if (priorityFilter !== 'Semua' && t.priority !== priorityFilter) return false;
    if (
      searchQuery.trim() &&
      !t.text.toLowerCase().includes(searchQuery.trim().toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#3D352E] py-6 px-4 pb-24 sm:py-10">
      <main className="max-w-md mx-auto">
        <Header totalCount={totalCount} completedCount={completedCount} />

        <FilterTabs
          filter={filter}
          onFilterChange={setFilter}
          priorityFilter={priorityFilter}
          onPriorityFilterChange={setPriorityFilter}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          hasCompleted={completedCount > 0}
          onClearCompleted={clearCompleted}
        />

        {filteredTodos.length === 0 ? (
          <div className="bg-white border border-[#F0E6DC] rounded-3xl p-8 text-center shadow-2xs">
            <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-[#F29F67]/15 flex items-center justify-center text-[#F29F67]">
              <Cat className="w-7 h-7" />
            </div>
            <p className="text-sm font-semibold text-[#8C8076]">
              Belum ada tugas nih, waktunya rebahan...
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {filteredTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
              />
            ))}
          </div>
        )}

        <TodoInput onAdd={addTodo} />
      </main>
    </div>
  );
}
