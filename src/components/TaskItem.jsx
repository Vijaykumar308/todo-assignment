import { useState } from 'react'
import styles from '../styles/App.module.css'

function TaskItem({ task, onToggle, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(task.title)
  const [error, setError] = useState('')

  const saveEdit = (event) => {
    event.preventDefault()
    const updatedTitle = title.trim()

    if (!updatedTitle) {
      setError('Task name cannot be empty.')
      return
    }

    if (!onUpdate(task.id, updatedTitle)) {
      setError('A task with this name already exists.')
      return
    }

    setError('')
    setIsEditing(false)
  }

  const cancelEdit = () => {
    setTitle(task.title)
    setError('')
    setIsEditing(false)
  }

  return (
    <li className={styles.taskItem}>
      {isEditing ? (
        <form className={styles.editForm} onSubmit={saveEdit}>
          <input
            className={styles.taskInput}
            type="text"
            value={title}
            onChange={(event) => {
              setTitle(event.target.value)
              if (event.target.value.trim()) setError('')
            }}
            maxLength={120}
            aria-label="Edit task name"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `edit-error-${task.id}` : undefined}
            autoFocus
          />
          <button className={styles.saveButton} type="submit">Save</button>
          <button className={styles.cancelButton} type="button" onClick={cancelEdit}>Cancel</button>
          {error && <span className={styles.inputError} id={`edit-error-${task.id}`} role="alert">{error}</span>}
        </form>
      ) : (
        <>
          <label className={styles.taskLabel}>
            
            <input
              className={styles.checkbox}
              type="checkbox"
              checked={task.completed}
              onChange={() => onToggle(task.id)}
            />
            <span className={task.completed ? styles.completedTask : ''}>
              {task.title}
            </span>
          </label>
          <div className={styles.taskActions}>
            <button
              className={styles.editButton}
              type="button"
              onClick={() => setIsEditing(true)}
              aria-label={`Edit ${task.title}`}
            >
              Edit
            </button>
            <button
              className={styles.deleteButton}
              type="button"
              onClick={() => onDelete(task.id)}
              aria-label={`Delete ${task.title}`}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </li>
  )
}

export default TaskItem
