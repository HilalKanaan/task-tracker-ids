import { useEffect, useMemo, useState } from 'react'
import type { Task, Filter } from './types'
import { TaskForm } from './components/TaskForm'
import { TaskItem } from './components/TaskItem'
import { FilterBar } from './components/FilterBar'
import { useLocalStorage } from './useLocalStorage'
import brandUrl from './brand.svg'
import './styles.css'

const STORAGE_KEY = 'tt_tasks_v1'

export default function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>(STORAGE_KEY, [])
  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState<string>('')

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          setTasks(JSON.parse(e.newValue))
        } catch {}
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [setTasks])

  const addTask = (title: string, notes?: string) => {
    const now = new Date().toISOString()
    const newTask: Task = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()),
      title: title.trim(),
      notes: notes?.trim() || undefined,
      completed: false,
      createdAt: now,
      updatedAt: now
    }
    setTasks(prev => [newTask, ...prev])
  }

  const updateTask = (id: string, patch: Partial<Omit<Task, 'id' | 'createdAt'>>) => {
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, ...patch, updatedAt: new Date().toISOString() } : t))
    )
  }

  const toggleTask = (id: string) => {
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, completed: !t.completed, updatedAt: new Date().toISOString() } : t))
    )
  }

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  const clearCompleted = () => {
    setTasks(prev => prev.filter(t => !t.completed))
  }

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim()
    return tasks.filter(t => {
      const matchesFilter = filter === 'all' ? true : filter === 'completed' ? t.completed : !t.completed
      const matchesQuery = q ? t.title.toLowerCase().includes(q) || (t.notes ?? '').toLowerCase().includes(q) : true
      return matchesFilter && matchesQuery
    })
  }, [tasks, filter, query])

  const remaining = tasks.filter(t => !t.completed).length
  const completed = tasks.length - remaining

  return (
    <div className="container">
      <header className="app-header card glow">
        <div className="brand">
          <img src={brandUrl} alt="IDS logo" />
          <div className="titles">
            <h1>IDS Task Tracker</h1>
            <p className="subtitle">Internship Edition · React + TypeScript</p>
          </div>
        </div>
        <div className="header-stats">
          <div className="pill success" title="Completed tasks">{completed} Done</div>
          <div className="pill warn" title="Remaining tasks">{remaining} Left</div>
        </div>
      </header>

      <section className="card elevate">
        <TaskForm onAdd={addTask} />
      </section>

      <section className="toolbar card">
        <FilterBar filter={filter} setFilter={setFilter} />
        <div className="search">
          <input
            type="text"
            placeholder="Search tasks…"
            value={query}
            onChange={e => setQuery(e.target.value)}
            aria-label="Search tasks"
          />
        </div>
        <div className="stats">
          <button className="btn ghost" onClick={clearCompleted} disabled={tasks.every(t => !t.completed)}>
            Clear completed
          </button>
        </div>
      </section>

      <section className="card">
        {filtered.length === 0 ? (
          <div className="empty">
            <svg width="120" height="120" viewBox="0 0 120 120" aria-hidden="true">
              <defs>
                <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="var(--ids-primary)"/>
                  <stop offset="1" stopColor="var(--ids-accent)"/>
                </linearGradient>
              </defs>
              <rect x="10" y="20" width="100" height="70" rx="12" fill="none" stroke="url(#g)" strokeWidth="4"/>
              <path d="M30 50 h60 M30 65 h40" stroke="url(#g)" strokeWidth="5" strokeLinecap="round"/>
              <circle cx="90" cy="80" r="8" fill="url(#g)"/>
              <path d="M35 95 q25 12 50 0" fill="none" stroke="url(#g)" strokeWidth="3" opacity="0.5"/>
            </svg>
            <p>No tasks yet — add one above!</p>
          </div>
        ) : (
          <ul className="list">
            {filtered.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={() => toggleTask(task.id)}
                onDelete={() => deleteTask(task.id)}
                onUpdate={(patch) => updateTask(task.id, patch)}
              />
            ))}
          </ul>
        )}
      </section>

      <footer className="app-footer">
        <small>© {new Date().getFullYear()} IDS — Built during internship</small>
      </footer>
    </div>
  )
}
