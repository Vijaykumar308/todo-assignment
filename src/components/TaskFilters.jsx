import styles from '../styles/App.module.css'

const filters = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'completed', label: 'Completed' },
]

function TaskFilters({ currentFilter, counts, onChange }) {
  return (
    <nav className={styles.filters} aria-label="Filter tasks">
      {filters.map((filter) => (
        <button
          key={filter.id}
          className={`${styles.filterButton} ${currentFilter === filter.id ? styles.selectedFilter : ''}`}
          type="button"
          onClick={() => onChange(filter.id)}
          aria-pressed={currentFilter === filter.id}
        >
          {filter.label} <span>{counts[filter.id]}</span>
        </button>
      ))}
    </nav>
  )
}

export default TaskFilters
