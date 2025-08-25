
import { useState } from 'react'
import type { Task } from '../types'

type Props = {
  task: Task
  onToggle: () => void
  onDelete: () => void
  onUpdate: (patch: Partial<Omit<Task, 'id' | 'createdAt'>>) => void
}

export function TaskItem({ task, onToggle, onDelete, onUpdate }: Props) {
  const [isEditing, setEditing] = useState(false)
  const [title, setTitle] = useState(task.title)
  const [notes, setNotes] = useState(task.notes ?? '')

  const save = () => {
    const newTitle = title.trim()
    if (!newTitle) return
    onUpdate({ title: newTitle, notes: notes.trim() || undefined })
    setEditing(false)
  }

  const cancel = () => {
    setTitle(task.title)
    setNotes(task.notes ?? '')
    setEditing(false)
  }

  return (
    <li className="item">
      <div className="left">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={onToggle}
          aria-label={task.completed ? 'Mark as incomplete' : 'Mark as completed'}
        />
        {isEditing ? (
          <div className="edit-fields">
            <input
              className="input inline"
              value={title}
              onChange={e => setTitle(e.target.value)}
              maxLength={120}
            />
            <textarea
              className="input inline notes"
              value={notes}
              onChange={e => setNotes(e.target.value)}
              rows={2}
            />
          </div>
        ) : (
          <div className="text">
            <span className={task.completed ? 'title done' : 'title'}>{task.title}</span>
            {task.notes && <span className="notes">{task.notes}</span>}
          </div>
        )}
      </div>

      <div className="right">
        {isEditing ? (
          <>
            <button className="btn small primary" onClick={save}>Save</button>
            <button className="btn small ghost" onClick={cancel}>Cancel</button>
          </>
        ) : (
          <>
            <button className="btn small ghost" onClick={() => setEditing(true)}>Edit</button>
            <button className="btn small danger" onClick={onDelete}>Delete</button>
          </>
        )}
      </div>
    </li>
  )
}
