
# Task Tracker (React + TypeScript)

A simple, clean Task Tracker app built with **React 18**, **TypeScript**, and **Vite**.  
It supports adding, editing, deleting, completing, and filtering tasks (All / Completed / Incomplete).  
Tasks are stored in **localStorage** for persistence.

## Features
- List tasks with title and optional notes
- Add new tasks
- Edit and delete tasks
- Mark tasks as completed / incomplete
- Filter by **All**, **Completed**, **Incomplete**
- Search by keyword
- Clear all completed tasks
- Persist data in `localStorage`
- Responsive, accessible UI with plain CSS
- Functional components & Hooks (`useState`, `useEffect`), with a tiny `useLocalStorage` hook

## Tech
- React 18, TypeScript, Vite
- No CSS framework (plain CSS, dark+light aware)
- No external state or UI libraries

## Getting Started

```bash
# 1) Install dependencies
npm install

# 2) Start dev server
npm run dev

# 3) Build for production
npm run build

# 4) Preview production build
npm run preview
```

Then open the URL printed by Vite (typically `http://localhost:5173` or `http://localhost:5173/`).

## Project Structure
```text
task-tracker/
├─ index.html
├─ package.json
├─ tsconfig.json
├─ vite.config.ts
└─ src/
   ├─ main.tsx
   ├─ App.tsx
   ├─ styles.css
   ├─ types.ts
   ├─ useLocalStorage.ts
   └─ components/
      ├─ TaskForm.tsx
      ├─ TaskItem.tsx
      └─ FilterBar.tsx
```

## Notes
- Data is saved under the key `tt_tasks_v1` in `localStorage`.
- `id` is created with `crypto.randomUUID()` when available, falling back to a timestamp.
- Edit is inline: click **Edit**, modify, then **Save** or **Cancel**.
- The UI adapts to your OS/browser color scheme (light/dark).

---

© 2025 Task Tracker
