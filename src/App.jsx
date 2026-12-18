import { useEffect, useState } from 'react'
import TaskFilters from './components/TaskFilters'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import { useTasks } from './hooks/useTasks'
import styles from './styles/App.module.css'

const THEME_STORAGE_KEY = 'todos.theme.v1'

const readThemePreference = () => {
  try {
    return {
      isDark: window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark',
      error: null,
    }
  } catch {
    return {
      isDark: false,
      error: 'Theme preference could not be read from this browser.',
    }
  }
}

function App() {
  const { tasks, addTask, toggleTask, updateTask, deleteTask, storageError } = useTasks()
  const [filter, setFilter] = useState('all')
  const [theme, setTheme] = useState(readThemePreference)
  const { isDark, error: themeStorageError } = theme

  useEffect(() => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light')
      setTheme((current) => ({ ...current, error: null }))
    } catch {
      setTheme((current) => ({
        ...current,
        error: 'Theme preference could not be saved in this browser.',
      }))
    }
  }, [isDark])

  const counts = {
    all: tasks.length,
    active: tasks.filter((task) => !task.completed).length,
    completed: tasks.filter((task) => task.completed).length,
  }

  const visibleTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })

  return (
    <div className={`${styles.page} ${isDark ? styles.dark : ''}`}>
      <main className={styles.container}>
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>REACT ASSIGNMENT</p>
            <h1>Task Management App</h1>
            <p className={styles.description}>
              Add tasks, keep track of your progress, and stay organized.
            </p>
          </div>
          <button
            className={styles.themeButton}
            type="button"
            onClick={() => setTheme((current) => ({ ...current, isDark: !current.isDark }))}
            aria-pressed={isDark}
          >
            Switch to {isDark ? 'light' : 'dark'} mode
          </button>
        </header>

        <section className={styles.taskCard} aria-label="Task manager">
          <TaskForm onAdd={addTask} />

          {storageError && (
            <p className={styles.storageError} role="alert">{storageError}</p>
          )}
          {themeStorageError && (
            <p className={styles.storageError} role="alert">{themeStorageError}</p>
          )}

          <div className={styles.listHeading}>
            <h2>My tasks</h2>
            <span>{counts.all} {counts.all === 1 ? 'task' : 'tasks'}</span>
          </div>

          <TaskFilters
            currentFilter={filter}
            counts={counts}
            onChange={setFilter}
          />
          <TaskList
            tasks={visibleTasks}
            filter={filter}
            onToggle={toggleTask}
            onUpdate={updateTask}
            onDelete={deleteTask}
          />
        </section>

        <footer className={styles.footer}>Your tasks are saved in this browser.</footer>
      </main>
    </div>
  )
}

export default App
