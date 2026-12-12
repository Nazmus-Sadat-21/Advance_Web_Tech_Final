import PropTypes from 'prop-types'
import './StatBadge.css'

function StatBadge({
  label,
  value,
  hint,
  tone = 'primary',
  icon,
  compact = false,
}) {
  return (
    <div className={`stat-badge stat-badge--${tone}${compact ? ' stat-badge--compact' : ''}`}>
      {icon ? (
        <span className="stat-badge__icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}

      <div className="stat-badge__content">
        <span className="stat-badge__label">{label}</span>
        <strong className="stat-badge__value">{value}</strong>
        {hint ? <span className="stat-badge__hint">{hint}</span> : null}
      </div>
    </div>
  )
}

StatBadge.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  hint: PropTypes.string,
  tone: PropTypes.oneOf(['primary', 'blue', 'amber', 'rose', 'neutral']),
  icon: PropTypes.node,
  compact: PropTypes.bool,
}

export default StatBadge
