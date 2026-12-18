import { useEffect, useRef, useState } from 'react'

const STORAGE_KEY = 'todos.tasks.v1'

const isTask = (value) => {
  return value
    && typeof value.id === 'string'
    && typeof value.title === 'string'
    && typeof value.completed === 'boolean'
}

const hasDuplicateTitle = (tasks, title, excludeId) => {
  const normalizedTitle = title.trim().toLowerCase()
  return tasks.some((task) => (
    task.id !== excludeId && task.title.trim().toLowerCase() === normalizedTitle
  ))
}

const readTasks = () => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (!saved) return { tasks: [], error: null }

    const parsed = JSON.parse(saved)
    if (!Array.isArray(parsed)) {
      return { tasks: [], error: 'Saved tasks could not be read.' }
    }

    const tasks = parsed
      .filter(isTask)
      .map(({ id, title, completed }) => ({ id, title, completed }))
    const error = tasks.length === parsed.length
      ? null
      : 'Some saved tasks could not be restored.'

    return { tasks, error }
  } catch {
    return { tasks: [], error: 'Saved tasks could not be read.' }
  }
}

const createTaskId = () => {
  return globalThis.crypto?.randomUUID?.()
    ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

export const useTasks = () => {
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

  const addTask = (title) => {
    if (hasDuplicateTitle(data.tasks, title)) return false

    setData((current) => ({
      ...current,
      tasks: [...current.tasks, { id: createTaskId(), title, completed: false }],
    }))
    return true
  }

  const toggleTask = (id) => {
    setData((current) => ({
      ...current,
      tasks: current.tasks.map((task) => (
        task.id === id ? { ...task, completed: !task.completed } : task
      )),
    }))
  }

  const updateTask = (id, title) => {
    if (hasDuplicateTitle(data.tasks, title, id)) return false

    setData((current) => ({
      ...current,
      tasks: current.tasks.map((task) => (
        task.id === id ? { ...task, title } : task
      )),
    }))
    return true
  }

  const deleteTask = (id) => {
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
