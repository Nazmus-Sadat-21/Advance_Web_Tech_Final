import { ArrowDownWideNarrow, ArrowUpAZ, ListOrdered } from 'lucide-react'
import PropTypes from 'prop-types'
import './SortControls.css'

const sortOptions = [
  { value: 'default', label: 'Default', icon: ListOrdered },
  { value: 'name', label: 'Name A–Z', icon: ArrowUpAZ },
  { value: 'gpa', label: 'GPA high–low', icon: ArrowDownWideNarrow },
]

function SortControls({ sortBy, onChange }) {
  return (
    <div className="sort-controls" role="group" aria-label="Sort students">
      <span className="sort-controls__label">Sort</span>
      {sortOptions.map(({ value, label, icon: Icon }) => (
        <button
          className={`sort-controls__button${sortBy === value ? ' is-active' : ''}`}
          key={value}
          type="button"
          aria-pressed={sortBy === value}
          onClick={() => onChange(value)}
        >
          <Icon size={14} />
          {label}
        </button>
      ))}
    </div>
  )
}

SortControls.propTypes = {
  sortBy: PropTypes.oneOf(['default', 'name', 'gpa']).isRequired,
  onChange: PropTypes.func.isRequired,
}

export default SortControls
