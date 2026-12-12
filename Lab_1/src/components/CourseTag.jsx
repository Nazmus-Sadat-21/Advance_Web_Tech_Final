import PropTypes from 'prop-types'
import './CourseTag.css'

function CourseTag({ courseName, color = 'mint' }) {
  return (
    <span className={`course-tag course-tag--${color}`}>
      {courseName}
    </span>
  )
}

CourseTag.propTypes = {
  courseName: PropTypes.string.isRequired,
  color: PropTypes.oneOf(['mint', 'sky', 'peach', 'lilac', 'rose', 'sand', 'slate']),
}

export default CourseTag
