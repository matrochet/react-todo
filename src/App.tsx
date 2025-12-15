import { useEffect, useState } from 'react'
import './App.css'

type Todo = { id: number; text: string; done: boolean }

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [input, setInput] = useState('')
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme') as 'light' | 'dark' | null
    if (saved) return saved
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    return prefersDark ? 'dark' : 'light'
  })

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') root.classList.add('dark')
    else root.classList.remove('dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  const addTodo = () => {
    const text = input.trim()
    if (!text) return
    setTodos((prev) => [{ id: Date.now(), text, done: false }, ...prev])
    setInput('')
  }

  const toggleTodo = (id: number) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  const removeTodo = (id: number) => {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    addTodo()
  }

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-zinc-900 dark:text-zinc-100">
      <header className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-zinc-800">
        <h1 className="text-2xl font-semibold">Ma Todo</h1>
        <button
          onClick={toggleTheme}
          className="px-3 py-2 rounded-md border border-slate-300 dark:border-zinc-700 bg-slate-100 dark:bg-zinc-800"
          aria-label="Basculer le thème"
        >
          {theme === 'dark' ? '☀️ Clair' : '🌙 Sombre'}
        </button>
      </header>
      <main className="max-w-xl mx-auto px-6 py-6">
      <form className="todo-form flex gap-2" onSubmit={onSubmit}>
        <input
          className="todo-input flex-1 px-3 py-2 rounded-md border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-800"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ajouter une tâche"
        />
        <button className="add-btn px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700" type="submit">Ajouter</button>
      </form>

      <ul className="todo-list mt-4 space-y-2">
        {todos.length === 0 && <li className="empty text-slate-500">Aucune tâche pour le moment</li>}
        {todos.map((t) => (
          <li key={t.id} className="todo-item flex items-center justify-between p-3 rounded-md border border-slate-200 dark:border-zinc-800">
            <label className={t.done ? 'line-through opacity-60' : ''}>
              <input type="checkbox" checked={t.done} onChange={() => toggleTodo(t.id)} />
              <span className="ml-2">{t.text}</span>
            </label>
            <button className="remove-btn px-3 py-1 rounded-md bg-red-600 text-white hover:bg-red-700" onClick={() => removeTodo(t.id)}>Supprimer</button>
          </li>
        ))}
      </ul>
      </main>
    </div>
  )
}

export default App
