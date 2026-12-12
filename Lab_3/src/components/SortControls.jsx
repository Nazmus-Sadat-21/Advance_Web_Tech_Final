import { ArrowDownWideNarrow, ArrowUpAZ, ListOrdered } from 'lucide-react'
import { useStudents } from '../context/StudentContext.jsx'
import './SortControls.css'

const sortOptions = [
  { value: 'default', label: 'Default', icon: ListOrdered },
  { value: 'name', label: 'Name A–Z', icon: ArrowUpAZ },
  { value: 'gpa', label: 'GPA high–low', icon: ArrowDownWideNarrow },
]

function SortControls() {
  const { sortBy, setSortBy } = useStudents()

  return (
    <div className="sort-controls" role="group" aria-label="Sort students">
      <span className="sort-controls__label">Sort</span>
      {sortOptions.map(({ value, label, icon: Icon }) => (
        <button
          className={`sort-controls__button${sortBy === value ? ' is-active' : ''}`}
          key={value}
          type="button"
          aria-pressed={sortBy === value}
          onClick={() => setSortBy(value)}
        >
          <Icon size={14} />
          {label}
        </button>
      ))}
    </div>
  )
}

export default SortControls
