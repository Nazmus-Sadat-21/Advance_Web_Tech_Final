import { useState } from 'react'
import { ArrowUpRight, Heart, MoreHorizontal } from 'lucide-react'
import PropTypes from 'prop-types'
import CourseTag from './CourseTag.jsx'
import StatBadge from './StatBadge.jsx'
import './StudentCard.css'

function StudentCard({
  name,
  id,
  avatar,
  gpa,
  major,
  credits,
  progress,
  standing,
  standingTone,
  courses,
  isFavorite = false,
  onToggleFavorite,
}) {
  const [favorite, setFavorite] = useState(isFavorite)

  function handleFavoriteToggle() {
    setFavorite((current) => !current)
    onToggleFavorite?.(id)
  }

  return (
    <article className="student-card">
      <div className="student-card__top">
        <div className="student-card__avatar-wrap">
          <img
            className="student-card__avatar"
            src={avatar}
            alt={`Portrait of ${name}`}
            width="72"
            height="72"
          />
          <span className="student-card__presence" aria-hidden="true" />
        </div>

        <div className="student-card__actions">
          <button
            className={`student-card__favorite${favorite ? ' is-favorite' : ''}`}
            type="button"
            aria-pressed={favorite}
            aria-label={favorite ? `Remove ${name} from favorites` : `Add ${name} to favorites`}
            onClick={handleFavoriteToggle}
          >
            <Heart size={17} fill={favorite ? 'currentColor' : 'none'} />
          </button>

          <button
            className="student-card__menu"
            type="button"
            aria-label={`More options for ${name}`}
          >
            <MoreHorizontal size={18} />
          </button>
        </div>
      </div>

      <div className="student-card__identity">
        <div className="student-card__name-row">
          <h3>{name}</h3>
          <span className={`standing standing--${standingTone}`}>{standing}</span>
        </div>
        <p className="student-card__major">{major}</p>
        <p className="student-card__id">{id}</p>
      </div>

      <div className="student-card__stats">
        <StatBadge compact label="GPA" value={gpa.toFixed(2)} tone="primary" />
        <StatBadge compact label="Credits" value={credits} tone="neutral" />
      </div>

      <div className="student-card__courses">
        <span className="student-card__label">Enrolled courses</span>
        <div className="student-card__course-list">
          {courses.map((course) => (
            <CourseTag
              key={course.courseName}
              courseName={course.courseName}
              color={course.color}
            />
          ))}
        </div>
      </div>

      <div className="student-progress">
        <div className="student-progress__meta">
          <span>Degree progress</span>
          <strong>{progress}%</strong>
        </div>
        <div
          className="student-progress__track"
          role="progressbar"
          aria-label={`${name}'s degree progress`}
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow={progress}
        >
          <span style={{ width: `${progress}%` }} />
        </div>
      </div>

      <footer className="student-card__footer">
        <span className="student-card__activity">
          <span aria-hidden="true" />
          Active today
        </span>
        <button className="student-card__profile-link" type="button">
          View profile
          <ArrowUpRight size={14} />
        </button>
      </footer>
    </article>
  )
}

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  credits: PropTypes.number.isRequired,
  progress: PropTypes.number.isRequired,
  standing: PropTypes.string.isRequired,
  standingTone: PropTypes.oneOf(['success', 'warning', 'neutral']).isRequired,
  courses: PropTypes.arrayOf(
    PropTypes.shape({
      courseName: PropTypes.string.isRequired,
      color: PropTypes.oneOf(['mint', 'sky', 'peach', 'lilac', 'rose', 'sand', 'slate'])
        .isRequired,
    }),
  ).isRequired,
  isFavorite: PropTypes.bool,
  onToggleFavorite: PropTypes.func,
}

export default StudentCard
