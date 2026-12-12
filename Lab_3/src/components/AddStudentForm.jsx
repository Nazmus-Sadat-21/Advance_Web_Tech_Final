import { useState } from 'react'
import { UserPlus } from 'lucide-react'
import PropTypes from 'prop-types'
import { useStudents } from '../context/StudentContext.jsx'
import './AddStudentForm.css'

const empty = { name: '', id: '', major: '', gpa: '', courses: '' }

const avatarPool = [
  '/avatars/amara.svg',
  '/avatars/elias.svg',
  '/avatars/noor.svg',
  '/avatars/priya.svg',
  '/avatars/sofia.svg',
  '/avatars/theo.svg',
]

const courseColors = ['mint', 'sky', 'peach', 'lilac', 'rose', 'sand', 'slate']

function validate(values, existingIds) {
  const errors = {}
  const name = values.name.trim()
  const id = values.id.trim()
  const major = values.major.trim()
  const gpaRaw = values.gpa.trim()

  if (!name) errors.name = 'Full name is required.'

  if (!id) {
    errors.id = 'Student ID is required.'
  } else if (!/^\d+$/.test(id)) {
    errors.id = 'Student ID must be numeric.'
  } else if (existingIds.has(`STU-${id}`) || existingIds.has(id)) {
    errors.id = 'This Student ID already exists.'
  }

  if (!major) errors.major = 'Major is required.'

  if (gpaRaw === '') {
    errors.gpa = 'GPA is required.'
  } else {
    const gpa = Number(gpaRaw)
    if (Number.isNaN(gpa) || gpa < 0 || gpa > 4) {
      errors.gpa = 'GPA must be a number between 0.0 and 4.0.'
    }
  }

  return errors
}

function AddStudentForm({ onSuccess }) {
  const { students, addStudent } = useStudents()
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  function handleChange(e) {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
    // clear field error on change
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  function handleBlur(e) {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const existingIds = new Set(students.map((s) => s.id))
    const nextErrors = validate(values, existingIds)
    setErrors(nextErrors)
    setTouched({ name: true, id: true, major: true, gpa: true, courses: true })

    if (Object.keys(nextErrors).length > 0) return

    const courseNames = values.courses
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean)
    const courses =
      courseNames.length > 0
        ? courseNames.map((courseName, i) => ({
            courseName,
            color: courseColors[i % courseColors.length],
          }))
        : [{ courseName: 'General Studies', color: 'slate' }]

    const gpa = Number(values.gpa.trim())
    const student = {
      id: values.id.trim().startsWith('STU-') ? values.id.trim() : `STU-${values.id.trim()}`,
      name: values.name.trim(),
      avatar: avatarPool[students.length % avatarPool.length],
      gpa,
      credits: 0,
      major: values.major.trim(),
      standing: gpa >= 3.7 ? "Dean's list" : gpa >= 3.0 ? 'On track' : 'Needs support',
      standingTone: gpa >= 3.7 ? 'success' : gpa >= 3.0 ? 'neutral' : 'warning',
      progress: Math.round((gpa / 4) * 100),
      courses,
    }

    addStudent(student)
    setValues(empty)
    setErrors({})
    setTouched({})
    onSuccess?.(student.name)
  }

  return (
    <section className="dashboard-section add-student" id="add-student" aria-labelledby="add-student-title">
      <div className="section-heading">
        <div>
          <p className="section-eyebrow">Registration</p>
          <h2 id="add-student-title">Add a new student</h2>
          <p className="section-description">
            Register a learner to the roster. New entries appear instantly and are saved locally.
          </p>
        </div>
      </div>

      <form className="add-form" onSubmit={handleSubmit} noValidate>
        <div className="add-form__grid">
          <label className="field">
            <span className="field__label">Full name <span className="field__req">*</span></span>
            <input
              className={`field__input${errors.name && touched.name ? ' is-invalid' : ''}`}
              type="text"
              name="name"
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g. Amina Rahman"
              aria-invalid={!!(errors.name && touched.name)}
              aria-describedby={errors.name ? 'err-name' : undefined}
            />
            {errors.name && touched.name ? (
              <span className="field__error" id="err-name" role="alert">{errors.name}</span>
            ) : null}
          </label>

          <label className="field">
            <span className="field__label">Student ID <span className="field__req">*</span></span>
            <input
              className={`field__input${errors.id && touched.id ? ' is-invalid' : ''}`}
              type="text"
              name="id"
              value={values.id}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g. 2490"
              inputMode="numeric"
              aria-invalid={!!(errors.id && touched.id)}
              aria-describedby={errors.id ? 'err-id' : undefined}
            />
            {errors.id && touched.id ? (
              <span className="field__error" id="err-id" role="alert">{errors.id}</span>
            ) : <span className="field__hint">Numeric only. Saved as STU-&lt;id&gt;.</span>}
          </label>

          <label className="field">
            <span className="field__label">Major <span className="field__req">*</span></span>
            <input
              className={`field__input${errors.major && touched.major ? ' is-invalid' : ''}`}
              type="text"
              name="major"
              value={values.major}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g. Computer Science"
              aria-invalid={!!(errors.major && touched.major)}
              aria-describedby={errors.major ? 'err-major' : undefined}
            />
            {errors.major && touched.major ? (
              <span className="field__error" id="err-major" role="alert">{errors.major}</span>
            ) : null}
          </label>

          <label className="field">
            <span className="field__label">GPA <span className="field__req">*</span></span>
            <input
              className={`field__input${errors.gpa && touched.gpa ? ' is-invalid' : ''}`}
              type="number"
              name="gpa"
              value={values.gpa}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="0.00 – 4.00"
              min="0"
              max="4"
              step="0.01"
              aria-invalid={!!(errors.gpa && touched.gpa)}
              aria-describedby={errors.gpa ? 'err-gpa' : undefined}
            />
            {errors.gpa && touched.gpa ? (
              <span className="field__error" id="err-gpa" role="alert">{errors.gpa}</span>
            ) : null}
          </label>

          <label className="field field--full">
            <span className="field__label">Courses <span className="field__optional">(comma-separated)</span></span>
            <input
              className="field__input"
              type="text"
              name="courses"
              value={values.courses}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g. Data Structures, Algorithms, Web Dev"
            />
            <span className="field__hint">Leave blank to assign General Studies.</span>
          </label>
        </div>

        <div className="add-form__actions">
          <button className="button button--primary" type="submit">
            <UserPlus size={16} />
            Add student
          </button>
          <button
            className="button button--subtle"
            type="button"
            onClick={() => { setValues(empty); setErrors({}); setTouched({}) }}
          >
            Clear
          </button>
        </div>
      </form>
    </section>
  )
}

AddStudentForm.propTypes = {
  onSuccess: PropTypes.func,
}

export default AddStudentForm
