import TaskItem from './TaskItem'
import styles from '../styles/App.module.css'

function TaskList({ tasks, filter, onToggle, onUpdate, onDelete }) {
  if (!tasks.length) {
    const message = filter === 'completed'
      ? 'Completed tasks will appear here.'
      : filter === 'active'
        ? 'You have no active tasks.'
        : 'No tasks yet. Add one above to get started.'

    return <p className={styles.emptyMessage}>{message}</p>
  }

  return (
    <ul className={styles.taskList}>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}

export default TaskList
