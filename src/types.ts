
export type Task = {
  id: string
  title: string
  notes?: string
  completed: boolean
  createdAt: string // ISO string
  updatedAt?: string // ISO string
}

export type Filter = 'all' | 'completed' | 'incomplete'
