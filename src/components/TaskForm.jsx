import { useState } from 'react'
import styles from '../styles/App.module.css'

function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const taskTitle = title.trim()

    if (!taskTitle) {
      setError('Please enter a task before adding it.')
      return
    }

    if (!onAdd(taskTitle)) {
      setError('A task with this name already exists.')
      return
    }

    setTitle('')
    setError('')
  }

  const handleChange = (event) => {
    setTitle(event.target.value)
    if (event.target.value.trim()) setError('')
  }

  return (
    <form className={styles.taskForm} onSubmit={handleSubmit} noValidate>
      <label className={styles.inputLabel} htmlFor="new-task">Add a new task</label>
      <div className={styles.inputRow}>
        <input
          id="new-task"
          className={styles.taskInput}
          type="text"
          value={title}
          onChange={handleChange}
          maxLength={120}
          placeholder="What do you need to do?"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'task-error' : undefined}
        />
        <button className={styles.addButton} type="submit">Add task</button>
      </div>
      {error && <p className={styles.inputError} id="task-error" role="alert">{error}</p>}
    </form>
  )
}

export default TaskForm
