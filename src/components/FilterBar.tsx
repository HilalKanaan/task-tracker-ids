
import type { Filter } from '../types'

type Props = {
  filter: Filter
  setFilter: (f: Filter) => void
}

export function FilterBar({ filter, setFilter }: Props) {
  const btn = (id: Filter, label: string) => (
    <button
      key={id}
      className={filter === id ? 'chip active' : 'chip'}
      onClick={() => setFilter(id)}
      aria-pressed={filter === id}
    >
      {label}
    </button>
  )

  return (
    <div className="filters">
      {btn('all', 'All')}
      {btn('completed', 'Completed')}
      {btn('incomplete', 'Incomplete')}
    </div>
  )
}
