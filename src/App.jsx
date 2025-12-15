import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import TodoItem from './components/TodoItem';
import Card from './components/Card';

const FILTERS = {
  all: 'Tous',
  active: 'Actives',
  completed: 'Terminées',
};

export default function App() {
  const addButtonRef = useRef(null);
  const [compact, setCompact] = useState(false);
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') return saved;
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  const [todos, setTodos] = useState(() => {
    try {
      const raw = localStorage.getItem('todos');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [text, setText] = useState('');
  const [filter, setFilter] = useState('all');
  const filterOrder = ['all', 'active', 'completed'];

  const onFilterKeyDown = (e) => {
    const currentIndex = filterOrder.indexOf(filter);
    if (currentIndex === -1) return;
    if (e.key === 'ArrowRight') {
      const next = filterOrder[Math.min(currentIndex + 1, filterOrder.length - 1)];
      setFilter(next);
      e.preventDefault();
    } else if (e.key === 'ArrowLeft') {
      const prev = filterOrder[Math.max(currentIndex - 1, 0)];
      setFilter(prev);
      e.preventDefault();
    } else if (e.key === 'Home') {
      setFilter(filterOrder[0]);
      e.preventDefault();
    } else if (e.key === 'End') {
      setFilter(filterOrder[filterOrder.length - 1]);
      e.preventDefault();
    }
  };

  useEffect(() => {
    try {
      localStorage.setItem('todos', JSON.stringify(todos));
    } catch {
      // ignore persistence errors
    }
  }, [todos]);

  const remainingCount = useMemo(
    () => todos.filter((t) => !t.completed).length,
    [todos]
  );

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter((t) => !t.completed);
      case 'completed':
        return todos.filter((t) => t.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  const addTodo = () => {
    const value = text.trim();
    if (!value) return;
    const newTodo = {
      id: crypto.randomUUID(),
      text: value,
      completed: false,
    };
    setTodos((prev) => [newTodo, ...prev]);
    setText('');
    addButtonRef.current?.focus();
  };

  const onToggle = (id) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const onDelete = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const onEdit = (id, newText) => {
    const value = (newText || '').trim();
    if (!value) return;
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, text: value } : t)));
  };

  const onEnterAdd = (e) => {
    if (e.key === 'Enter') addTodo();
  };

  const allCompleted = todos.length > 0 && todos.every((t) => t.completed);
  const clearCompleted = () => setTodos((prev) => prev.filter((t) => !t.completed));
  const toggleAll = () => {
    const target = !allCompleted;
    setTodos((prev) => prev.map((t) => ({ ...t, completed: target })));
  };

  // Mini-calendrier retiré: la Todo reste simple et directe.

  return (
    <div
      className="h-screen flex items-center justify-center px-3 sm:px-4 bg-neutral-200 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 transition-colors overflow-hidden"
      role="application"
      aria-label="Application de gestion de tâches"
    >
      <div className="w-full max-w-5xl h-full">
        <Card
          className="h-full p-4 sm:p-6"
          role="region"
          aria-labelledby="todo-title"
        >
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between gap-3">
              <h1 id="todo-title" className="text-xl sm:text-2xl font-semibold tracking-tight">Ma Todo</h1>
              <motion.button
                onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl border bg-white/10 dark:bg-neutral-700/50 border-neutral-700/40 text-neutral-900 dark:text-neutral-100 backdrop-blur-md hover:bg-white/20 dark:hover:bg-neutral-700/70 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-[background] duration-300"
                aria-label="Basculer le thème"
                whileTap={{ scale: 0.96 }}
                animate={{
                  backgroundColor: theme === 'dark' ? 'rgba(64,64,64,0.5)' : 'rgba(255,255,255,0.1)'
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              >
                <AnimatePresence initial={false} mode="wait">
                  {theme === 'dark' ? (
                    <motion.span
                      key="sun"
                      initial={{ opacity: 0, y: 6, rotate: -10 }}
                      animate={{ opacity: 1, y: 0, rotate: 0 }}
                      exit={{ opacity: 0, y: -6, rotate: 10 }}
                      transition={{ duration: 0.2 }}
                      className="inline-flex items-center gap-2"
                    >
                      <span aria-hidden>☀️</span>
                      <span className="text-sm">Clair</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="moon"
                      initial={{ opacity: 0, y: 6, rotate: 10 }}
                      animate={{ opacity: 1, y: 0, rotate: 0 }}
                      exit={{ opacity: 0, y: -6, rotate: -10 }}
                      transition={{ duration: 0.2 }}
                      className="inline-flex items-center gap-2"
                    >
                      <span aria-hidden>🌙</span>
                      <span className="text-sm">Sombre</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
            {/* Liens démo + GitHub et mention */}
            <div className="mt-2 flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="text-xs sm:text-sm text-neutral-700 dark:text-white/70">✨ Projet personnel – React + Tailwind</span>
              <a
                href="https://react-todo-mocha-ten.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ouvrir la démo (nouvel onglet)"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-2xl border text-xs sm:text-sm bg-neutral-100/70 dark:bg-neutral-700 text-neutral-800 dark:text-white/80 hover:bg-neutral-200 dark:hover:bg-neutral-600 border-neutral-300 dark:border-neutral-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <span aria-hidden>🔗</span> Démo
              </a>
              <a
                href="https://github.com/matrochet/react-todo"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ouvrir le dépôt GitHub (nouvel onglet)"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-2xl border text-xs sm:text-sm bg-neutral-100/70 dark:bg-neutral-700 text-neutral-800 dark:text-white/80 hover:bg-neutral-200 dark:hover:bg-neutral-600 border-neutral-300 dark:border-neutral-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <span aria-hidden>🧑‍💻</span> GitHub
              </a>
            </div>
            <div className="mt-4 border-t border-neutral-300 dark:border-neutral-700"></div>
            <p className="text-sm text-neutral-700 dark:text-white/70 mt-2">Simple, propre et lisible.</p>

            {/* Input + Add */}
            <div className="mt-4 sm:mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 p-3 rounded-2xl bg-neutral-100/70 dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-700">
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={onEnterAdd}
                placeholder="Ajouter une tâche..."
                aria-label="Ajouter une nouvelle tâche"
                className="w-full sm:flex-1 rounded-2xl px-4 py-2 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 placeholder:text-neutral-500 dark:placeholder:text-white/60 text-neutral-900 dark:text-white/90 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all"
              />
              <button
                onClick={addTodo}
                ref={addButtonRef}
                className="w-full sm:w-auto px-4 py-2 rounded-2xl bg-blue-600 text-white shadow-[0_8px_30px_rgba(0,0,0,0.35)] hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-600 border border-blue-600 dark:border-blue-500 transition-all disabled:opacity-60 transform active:scale-95 duration-150"
                disabled={!text.trim()}
                aria-disabled={!text.trim()}
                aria-label="Ajouter la tâche"
              >
                Ajouter
              </button>
            </div>
            {/* Filters + Counter */}
            <div className="mt-3 sm:mt-4 flex flex-col sm:flex-row gap-3 sm:gap-0 sm:items-center sm:justify-between">
              <span className="text-sm sm:text-base text-neutral-700 dark:text-white/70" aria-live="polite">
                {remainingCount} tâche{remainingCount !== 1 ? 's' : ''} restante{remainingCount !== 1 ? 's' : ''}
              </span>
              <div
                className="flex flex-wrap gap-2"
                role="radiogroup"
                aria-label="Filtrer les tâches"
                aria-live="polite"
                onKeyDown={onFilterKeyDown}
              >
                {Object.entries(FILTERS).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setFilter(key)}
                    role="radio"
                    aria-checked={filter === key}
                    tabIndex={filter === key ? 0 : -1}
                    className={`px-3 py-1.5 rounded-2xl border text-sm sm:text-base transition-colors transform active:scale-95 duration-150 ${
                      filter === key
                        ? 'bg-blue-600 text-white border-blue-600 dark:border-blue-500'
                        : 'bg-neutral-100/70 dark:bg-neutral-700 text-neutral-800 dark:text-white/80 hover:bg-neutral-200 dark:hover:bg-neutral-600 border border-neutral-300 dark:border-neutral-700'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            {/* Bulk actions + total */}
            <div className="mt-3 sm:mt-4 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
              <div className="flex gap-2">
                <button
                  onClick={toggleAll}
                  className="px-3 py-1.5 rounded-2xl bg-neutral-100/70 dark:bg-neutral-700 text-neutral-900 dark:text-white/90 hover:bg-neutral-200 dark:hover:bg-neutral-600 border border-neutral-300 dark:border-neutral-700 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-colors w-full sm:w-auto transform active:scale-95 duration-150"
                  aria-label={allCompleted ? 'Marquer toutes les tâches comme actives' : 'Marquer toutes les tâches comme terminées'}
                >
                  {allCompleted ? 'Tout décocher' : 'Tout cocher'}
                </button>
                <button
                  onClick={clearCompleted}
                  className="px-3 py-1.5 rounded-2xl bg-neutral-100/70 dark:bg-neutral-700 text-neutral-900 dark:text-white/90 hover:bg-neutral-200 dark:hover:bg-neutral-600 border border-neutral-300 dark:border-neutral-700 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-colors disabled:opacity-60 w-full sm:w-auto transform active:scale-95 duration-150"
                  disabled={todos.every((t) => !t.completed)}
                  aria-disabled={todos.every((t) => !t.completed)}
                  aria-label="Supprimer toutes les tâches terminées"
                >
                  Supprimer terminées
                </button>
              </div>
              <span className="text-xs sm:text-sm text-neutral-700 dark:text-white/60">Total: {todos.length}</span>
            </div>

            {/* Liste seule (calendrier retiré) */}
            <div className="mt-4 sm:mt-5 flex-1 min-h-0">
              <div className={`rounded-2xl border border-neutral-300 dark:border-neutral-700 bg-neutral-100/60 dark:bg-neutral-700/60 ${compact ? 'p-2' : 'p-3'} flex flex-col min-h-0`}>
                <div className="flex items-center justify-between mb-2">
                  <h2 className={`font-medium text-neutral-900 dark:text-white/90 ${compact ? 'text-xs sm:text-sm' : 'text-sm sm:text-base'}`}>Liste des tâches</h2>
                  <button
                    onClick={() => setCompact((c) => !c)}
                    className={`px-2.5 py-1.5 rounded-2xl border ${compact ? 'text-xs' : 'text-sm'} transition-colors transform active:scale-95 duration-150 ${compact ? 'bg-blue-600 text-white border-blue-600 dark:border-blue-500' : 'bg-neutral-100/70 dark:bg-neutral-700 text-neutral-800 dark:text-white/80 hover:bg-neutral-200 dark:hover:bg-neutral-600 border border-neutral-300 dark:border-neutral-700'}`}
                    aria-pressed={compact}
                    aria-label="Basculer le mode compact"
                  >
                    {compact ? 'Mode compact' : 'Mode confortable'}
                  </button>
                </div>
                <motion.ul
                  layout
                  className={`${compact ? 'space-y-1' : 'space-y-2'} overflow-auto pr-1 flex-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md`}
                  role="list"
                  aria-label="Liste des tâches"
                  tabIndex={0}
                >
                  <AnimatePresence initial={false} mode="popLayout">
                    {filteredTodos.length === 0 ? (
                      <motion.li
                        key="empty"
                        className={`text-sm text-neutral-700 dark:text-white/70 ${compact ? 'py-3' : 'py-6'} text-center border border-dashed border-neutral-300 dark:border-neutral-700 rounded-2xl bg-neutral-100/70 dark:bg-neutral-700`}
                        role="listitem"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                      >
                        Aucune tâche pour le moment
                      </motion.li>
                    ) : (
                      filteredTodos.map((todo) => (
                        <TodoItem
                          key={todo.id}
                          todo={todo}
                          onToggle={() => onToggle(todo.id)}
                          onDelete={() => onDelete(todo.id)}
                          onEdit={(newText) => onEdit(todo.id, newText)}
                        />
                      ))
                    )}
                  </AnimatePresence>
                </motion.ul>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
