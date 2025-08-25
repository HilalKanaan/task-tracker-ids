
import { useState } from 'react'

type Props = {
  onAdd: (title: string, notes?: string) => void
}

export function TaskForm({ onAdd }: Props) {
  const [title, setTitle] = useState('')
  const [notes, setNotes] = useState('')

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const t = title.trim()
    if (!t) return
    onAdd(t, notes.trim() || undefined)
    setTitle('')
    setNotes('')
  }

  return (
    <form onSubmit={submit} className="task-form">
      <div className="row">
        <input
          className="input title"
          type="text"
          placeholder="Add a new task…"
          value={title}
          onChange={e => setTitle(e.target.value)}
          aria-label="Task title"
          required
          maxLength={120}
        />
        <button className="btn primary" type="submit">Add</button>
      </div>
      <textarea
        className="input notes"
        placeholder="Notes (optional)"
        value={notes}
        onChange={e => setNotes(e.target.value)}
        aria-label="Task notes"
        rows={3}
      />
    </form>
  )
}
