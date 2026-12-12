import { Search, X } from 'lucide-react'
import PropTypes from 'prop-types'
import './SearchBar.css'

function SearchBar({
  value,
  onChange,
  placeholder = 'Search by name or major…',
  resultCount = 0,
}) {
  return (
    <div className="search-bar">
      <span className="search-bar__icon" aria-hidden="true">
        <Search size={16} />
      </span>

      <input
        className="search-bar__input"
        type="search"
        value={value}
        placeholder={placeholder}
        aria-label="Search students by name or major"
        onChange={(event) => onChange(event.target.value)}
      />

      {value ? (
        <button
          className="search-bar__clear"
          type="button"
          aria-label="Clear search"
          onClick={() => onChange('')}
        >
          <X size={15} />
        </button>
      ) : null}

      <span className="search-bar__count" aria-live="polite">
        {resultCount} found
      </span>
    </div>
  )
}

SearchBar.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  resultCount: PropTypes.number,
}

export default SearchBar
