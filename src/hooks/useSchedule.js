import { useState } from 'react'

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function useSchedule() {
  const [kids, setKids] = useState(() => load('kids', []))
  const [tasks, setTasks] = useState(() => load('tasks', []))

  function updateKids(next) {
    setKids(next)
    save('kids', next)
  }

  function updateTasks(next) {
    setTasks(next)
    save('tasks', next)
  }

  function addKid(kid) {
    const next = [...kids, { ...kid, id: crypto.randomUUID() }]
    updateKids(next)
  }

  function removeKid(kidId) {
    updateKids(kids.filter((k) => k.id !== kidId))
    updateTasks(tasks.filter((t) => t.kidId !== kidId))
  }

  function addTask(task) {
    const next = [...tasks, { ...task, id: crypto.randomUUID(), completed: {} }]
    updateTasks(next)
  }

  function updateTask(taskId, changes) {
    updateTasks(tasks.map((t) => (t.id === taskId ? { ...t, ...changes } : t)))
  }

  function removeTask(taskId) {
    updateTasks(tasks.filter((t) => t.id !== taskId))
  }

  function toggleComplete(taskId, dateKey) {
    updateTasks(
      tasks.map((t) => {
        if (t.id !== taskId) return t
        const completed = { ...t.completed }
        if (completed[dateKey]) {
          delete completed[dateKey]
        } else {
          completed[dateKey] = true
        }
        return { ...t, completed }
      })
    )
  }

  return { kids, tasks, addKid, removeKid, addTask, updateTask, removeTask, toggleComplete }
}
