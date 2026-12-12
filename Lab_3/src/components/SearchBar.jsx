import { Search, X } from 'lucide-react'
import { useStudents } from '../context/StudentContext.jsx'
import './SearchBar.css'

function SearchBar() {
  const { query, setQuery, filteredStudents } = useStudents()

  return (
    <div className="search-bar">
      <span className="search-bar__icon" aria-hidden="true">
        <Search size={16} />
      </span>

      <input
        className="search-bar__input"
        type="search"
        value={query}
        placeholder="Search by name or major..."
        aria-label="Search students by name or major"
        onChange={(event) => setQuery(event.target.value)}
      />

      {query ? (
        <button
          className="search-bar__clear"
          type="button"
          aria-label="Clear search"
          onClick={() => setQuery('')}
        >
          <X size={15} />
        </button>
      ) : null}

      <span className="search-bar__count" aria-live="polite">
        {filteredStudents.length} found
      </span>
    </div>
  )
}

export default SearchBar
