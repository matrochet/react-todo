import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(todo.text);
  const inputRef = useRef(null);
  const itemRef = useRef(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const saveEdit = () => {
    const trimmed = value.trim();
    if (!trimmed) {
      setValue(todo.text);
      setIsEditing(false);
      return;
    }
    onEdit(trimmed);
    setIsEditing(false);
  };

  const onKeyDown = (e) => {
    if (isEditing && e.key === 'Enter') saveEdit();
    if (isEditing && e.key === 'Escape') {
      setValue(todo.text);
      setIsEditing(false);
    }
    if (!isEditing && (e.key === 'Delete' || e.key === 'Backspace')) {
      onDelete();
    }
    if (!isEditing && e.key === 'Enter') {
      onToggle();
    }
  };

  return (
    <motion.li
      layout="position"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, height: 0, marginTop: 0, marginBottom: 0 }}
      transition={{
        layout: { duration: 0.22, ease: 'easeOut' },
        opacity: { duration: 0.18, ease: 'easeOut' },
        y: { duration: 0.18, ease: 'easeOut' }
      }}
      className="flex items-center gap-3 p-3 rounded-2xl bg-white/10 border border-white/30 hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-blue-600 transition-all text-white/90 cursor-pointer"
      role="listitem"
      aria-label={`Tâche: ${todo.text}`}
      aria-checked={todo.completed}
      tabIndex={0}
      onKeyDown={onKeyDown}
      ref={itemRef}
      onClick={(e) => {
        // Avoid toggling when clicking interactive controls
        const tag = e.target.tagName.toLowerCase();
        if (isEditing || tag === 'button' || tag === 'input' || tag === 'textarea') return;
        onToggle();
      }}
      draggable={false}
    >
      <label className="flex items-center gap-3 flex-1 select-none">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={onToggle}
          className="h-5 w-5 rounded border-white/40 text-blue-600 focus:ring-blue-600 bg-white/10"
          aria-label={todo.completed ? 'Marquer comme actif' : 'Marquer comme terminé'}
        />

        {isEditing ? (
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onBlur={saveEdit}
            onKeyDown={onKeyDown}
            aria-label="Modifier la tâche"
            className="flex-1 rounded-2xl border border-white/40 px-2 py-1 text-sm text-white/90 bg-white/10 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        ) : (
          <span
            onDoubleClick={() => setIsEditing(true)}
            className={`flex-1 text-sm ${
              todo.completed ? 'line-through opacity-60' : 'opacity-100'
            } text-neutral-900 dark:text-white/90`}
            aria-readonly="true"
          >
            {todo.text}
          </span>
        )}
      </label>

      {todo.dueDate && (
        <span className="text-[11px] px-2 py-1 rounded-2xl border border-white/30 bg-white/10 text-white/80">
          Échéance: {new Date(todo.dueDate).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' })}
        </span>
      )}

      <button
        onClick={onDelete}
        className="ml-1 border rounded-2xl px-3 py-2 text-sm bg-red-600 text-white hover:bg-red-500 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors border-white/30 transform active:scale-95 duration-150"
        aria-label="Supprimer la tâche"
        type="button"
      >
        Supprimer
      </button>
    </motion.li>
  );
}
