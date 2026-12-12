import { ArrowUpRight, Bell, GraduationCap, Heart, Moon, Search, Sun } from 'lucide-react'
import PropTypes from 'prop-types'
import { useTheme } from '../context/ThemeContext.jsx'
import { useStudents } from '../context/StudentContext.jsx'
import './DashboardHeader.css'

function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

function DashboardHeader({
  title,
  tagline,
  navItems,
  semester = 'Spring 2026',
  advisorName = 'Nazmus Sadat',
  advisorRole = 'Academic advisor',
}) {
  const { theme, toggleTheme } = useTheme()
  const { favorites } = useStudents()
  const favoriteCount = favorites.length

  return (
    <header className="dashboard-header">
      <div className="dashboard-header__texture" aria-hidden="true" />

      <div className="dashboard-header__inner">
        <div className="topbar">
          <a className="brand" href="#overview" aria-label="Northstar dashboard home">
            <span className="brand__mark" aria-hidden="true">
              <GraduationCap size={21} strokeWidth={1.9} />
            </span>
            <span className="brand__copy">
              <strong>Northstar</strong>
              <small>Student success</small>
            </span>
          </a>

          <nav className="main-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a
                className={`main-nav__link${item.active ? ' is-active' : ''}`}
                href={item.href}
                key={item.href}
                aria-current={item.active ? 'page' : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="topbar__actions">
            <button
              className="icon-button"
              type="button"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-pressed={theme === 'dark'}
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button className="icon-button" type="button" aria-label="Search dashboard">
              <Search size={18} />
            </button>
            <button className="icon-button icon-button--notification" type="button" aria-label="Notifications">
              <Bell size={18} />
              <span className="notification-dot" aria-hidden="true" />
            </button>

            <div className="profile-chip" aria-label={`Signed in as ${advisorName}, ${advisorRole}`}>
              <span className="profile-chip__avatar" aria-hidden="true">
                {getInitials(advisorName)}
              </span>
              <span className="profile-chip__copy">
                <strong>{advisorName}</strong>
                <small>{advisorRole}</small>
              </span>
            </div>
          </div>
        </div>

        <div className="header-hero">
          <div className="header-hero__copy">
            <p className="hero-kicker">
              <span className="hero-kicker__dot" aria-hidden="true" />
              {semester} <span aria-hidden="true">·</span> Cohort 08
            </p>
            <h1>{title}</h1>
            <p className="hero-tagline">{tagline}</p>

            <div className="hero-actions">
              <button className="button button--light" type="button">
                View reports
                <ArrowUpRight size={16} />
              </button>
              <a className="button button--outline-light" href="#add-student">
                Add student
              </a>
              <span className="hero-favorites" aria-label={`${favoriteCount} favorite students`}>
                <Heart size={15} fill={favoriteCount > 0 ? 'currentColor' : 'none'} />
                <strong>{favoriteCount}</strong>
                favorite{favoriteCount === 1 ? '' : 's'}
              </span>
            </div>
          </div>

          <aside className="week-card" aria-label="Weekly cohort progress">
            <div className="week-card__top">
              <span>This week</span>
              <span className="week-card__status">On track</span>
            </div>

            <div className="week-card__body">
              <div className="progress-ring" style={{ '--progress': '72%' }}>
                <div className="progress-ring__inner">
                  <strong>72%</strong>
                  <span>weekly goals</span>
                </div>
              </div>
              <div className="week-card__copy">
                <h2>A strong start to the term.</h2>
                <p>Most students are ahead of their weekly milestones.</p>
              </div>
            </div>

            <div className="week-card__metrics">
              <div>
                <strong>18</strong>
                <span>Sessions</span>
              </div>
              <div>
                <strong>06</strong>
                <span>Reviews</span>
              </div>
              <div>
                <strong>03</strong>
                <span>Flags</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </header>
  )
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  navItems: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
      active: PropTypes.bool,
    }),
  ).isRequired,
  semester: PropTypes.string,
  advisorName: PropTypes.string,
  advisorRole: PropTypes.string,
}

export default DashboardHeader
