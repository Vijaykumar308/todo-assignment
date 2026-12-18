import { useEffect, useRef, useState } from 'react'

const STORAGE_KEY = 'todos.tasks.v1'
const LEGACY_STORAGE_KEY = 'daymark.tasks.v1'

function isTask(value) {
  return value
    && typeof value.id === 'string'
    && typeof value.title === 'string'
    && typeof value.completed === 'boolean'
}

function readTasks() {
  try {
    const currentSaved = window.localStorage.getItem(STORAGE_KEY)
    const saved = currentSaved ?? window.localStorage.getItem(LEGACY_STORAGE_KEY)
    if (!saved) return { tasks: [], error: null }

    const parsed = JSON.parse(saved)
    if (!Array.isArray(parsed)) {
      return { tasks: [], error: 'Saved tasks could not be read.' }
    }

    const tasks = parsed
      .filter(isTask)
      .map(({ id, title, completed }) => ({ id, title, completed }))
    let error = tasks.length === parsed.length
      ? null
      : 'Some saved tasks could not be restored.'

    if (currentSaved === null) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
      } catch {
        error = error ?? 'Your tasks could not be saved in this browser.'
      }
    }

    return { tasks, error }
  } catch {
    return { tasks: [], error: 'Saved tasks could not be read.' }
  }
}

function createTaskId() {
  return globalThis.crypto?.randomUUID?.()
    ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

export function useTasks() {
  const [data, setData] = useState(readTasks)
  const previousTasks = useRef(data.tasks)

  useEffect(() => {
    if (previousTasks.current === data.tasks) return
    previousTasks.current = data.tasks

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data.tasks))
      setData((current) => ({ ...current, error: null }))
    } catch {
      setData((current) => ({
        ...current,
        error: 'Your tasks could not be saved in this browser.',
      }))
    }
  }, [data.tasks])

  function addTask(title) {
    setData((current) => ({
      ...current,
      tasks: [...current.tasks, { id: createTaskId(), title, completed: false }],
    }))
  }

  function toggleTask(id) {
    setData((current) => ({
      ...current,
      tasks: current.tasks.map((task) => (
        task.id === id ? { ...task, completed: !task.completed } : task
      )),
    }))
  }

  function updateTask(id, title) {
    setData((current) => ({
      ...current,
      tasks: current.tasks.map((task) => (
        task.id === id ? { ...task, title } : task
      )),
    }))
  }

  function deleteTask(id) {
    setData((current) => ({
      ...current,
      tasks: current.tasks.filter((task) => task.id !== id),
    }))
  }

  return {
    tasks: data.tasks,
    storageError: data.error,
    addTask,
    toggleTask,
    updateTask,
    deleteTask,
  }
}
