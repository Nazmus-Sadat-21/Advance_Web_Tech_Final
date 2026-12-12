import { useEffect, useMemo, useState } from 'react'
import {
  ArrowUpRight,
  BookOpenCheck,
  Download,
  GraduationCap,
  Sparkles,
  TriangleAlert,
  UsersRound,
} from 'lucide-react'
import DashboardHeader from './components/DashboardHeader.jsx'
import SearchBar from './components/SearchBar.jsx'
import SortControls from './components/SortControls.jsx'
import StatBadge from './components/StatBadge.jsx'
import StudentCard from './components/StudentCard.jsx'
import { students as studentRoster } from './data/students.js'
import './App.css'

const navItems = [
  { label: 'Overview', href: '#overview', active: true },
  { label: 'Students', href: '#students' },
  { label: 'Courses', href: '#courses' },
  { label: 'Insights', href: '#insights' },
]

const courseHealth = [
  { name: 'Data Structures', code: 'CS 214', completion: 92, students: 42, color: 'mint' },
  { name: 'Design Systems', code: 'IXD 302', completion: 84, students: 31, color: 'lilac' },
  { name: 'Climate Policy', code: 'ENV 218', completion: 77, students: 26, color: 'sky' },
  { name: 'Thermodynamics', code: 'ME 241', completion: 61, students: 38, color: 'rose' },
]

function App() {
  const [students, setStudents] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [favorites, setFavorites] = useState([])
  const [sortBy, setSortBy] = useState('default')

  // Simulate an API request so the dashboard practices a real loading lifecycle.
  useEffect(() => {
    const timer = setTimeout(() => {
      setStudents(studentRoster)
      setIsLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  const filteredStudents = useMemo(() => {
    const needle = query.trim().toLowerCase()

    if (!needle) {
      return students
    }

    return students.filter(
      (student) =>
        student.name.toLowerCase().includes(needle) ||
        student.major.toLowerCase().includes(needle),
    )
  }, [students, query])

  const sortedStudents = useMemo(() => {
    if (sortBy === 'name') {
      return [...filteredStudents].sort((a, b) => a.name.localeCompare(b.name))
    }

    if (sortBy === 'gpa') {
      return [...filteredStudents].sort((a, b) => b.gpa - a.gpa)
    }

    return filteredStudents
  }, [filteredStudents, sortBy])

  useEffect(() => {
    if (isLoading) {
      document.title = 'Loading students… | Northstar Dashboard'
      return
    }

    document.title = `Dashboard — ${sortedStudents.length} Student${
      sortedStudents.length === 1 ? '' : 's'
    }`
  }, [sortedStudents.length, isLoading])

  function toggleFavorite(studentId) {
    setFavorites((current) =>
      current.includes(studentId)
        ? current.filter((id) => id !== studentId)
        : [...current, studentId],
    )
  }

  return (
    <div className="app-shell">
      <DashboardHeader
        title="Student Dashboard"
        tagline="A focused view of learner progress, performance, and the moments that matter this semester."
        navItems={navItems}
        semester="Spring 2026"
        advisorName="Nazmus Sadat"
        advisorRole="Academic advisor"
        favoriteCount={favorites.length}
      />

      <main className="dashboard-main">
        <section className="dashboard-section overview" id="overview" aria-labelledby="overview-title">
          <div className="section-heading">
            <div>
              <p className="section-eyebrow">Cohort overview</p>
              <h2 id="overview-title">The semester, at a glance</h2>
            </div>
            <button className="button button--subtle" type="button">
              <Download size={16} />
              Export summary
            </button>
          </div>

          <div className="stat-grid">
            <StatBadge
              label="Cohort GPA"
              value="3.64"
              hint="+0.18 compared with last term"
              tone="primary"
              icon={<GraduationCap />}
            />
            <StatBadge
              label="Active students"
              value="248"
              hint="16 new learners this month"
              tone="blue"
              icon={<UsersRound />}
            />
            <StatBadge
              label="Credits completed"
              value="1,920"
              hint="62% of the semester goal"
              tone="amber"
              icon={<BookOpenCheck />}
            />
            <StatBadge
              label="At-risk students"
              value="12"
              hint="4 need a check-in this week"
              tone="rose"
              icon={<TriangleAlert />}
            />
          </div>
        </section>

        <section
          className="dashboard-section students-section"
          id="students"
          aria-labelledby="students-title"
        >
          <div className="section-heading">
            <div className="section-title-block">
              <p className="section-eyebrow">Spring 2026 · 248 learners</p>
              <h2 id="students-title">Students to watch</h2>
              <p className="section-description">
                {isLoading
                  ? 'Fetching the latest learner snapshot…'
                  : `Showing ${sortedStudents.length} of ${students.length} learners. Search live by name or major.`}
              </p>
            </div>

            <div className="section-toolbar">
              <SearchBar
                value={query}
                onChange={setQuery}
                resultCount={filteredStudents.length}
              />
              <SortControls sortBy={sortBy} onChange={setSortBy} />
            </div>
          </div>

          <div className="student-grid">
            {isLoading ? (
              <div className="student-loading" role="status" aria-live="polite">
                <span className="spinner" aria-hidden="true" />
                <p>Loading student roster…</p>
              </div>
            ) : sortedStudents.length === 0 ? (
              <div className="student-empty" role="status">
                <h3>No students match “{query}”</h3>
                <p>Try a different name or major, or clear the search to see everyone.</p>
                <button className="button button--subtle" type="button" onClick={() => setQuery('')}>
                  Clear search
                </button>
              </div>
            ) : (
              sortedStudents.map((student) => (
                <StudentCard
                  key={student.id}
                  name={student.name}
                  id={student.id}
                  avatar={student.avatar}
                  gpa={student.gpa}
                  major={student.major}
                  credits={student.credits}
                  progress={student.progress}
                  standing={student.standing}
                  standingTone={student.standingTone}
                  courses={student.courses}
                  isFavorite={favorites.includes(student.id)}
                  onToggleFavorite={toggleFavorite}
                />
              ))
            )}
          </div>
        </section>

        <section className="dashboard-section lower-section" aria-label="Course health and cohort insights">
          <div className="lower-grid">
            <div className="course-panel" id="courses" aria-labelledby="courses-title">
              <div className="panel-heading">
                <div>
                  <p className="section-eyebrow">Courses</p>
                  <h2 id="courses-title">Course health</h2>
                  <p className="panel-description">
                    A live pulse on the classes this cohort shares.
                  </p>
                </div>
                <button className="panel-link" type="button">
                  Course catalog
                  <ArrowUpRight size={14} />
                </button>
              </div>

              <div className="course-list">
                {courseHealth.map((course) => (
                  <div className={`course-health course-health--${course.color}`} key={course.code}>
                    <span className="course-health__code">{course.code}</span>
                    <div className="course-health__body">
                      <div className="course-health__meta">
                        <strong>{course.name}</strong>
                        <span>{course.completion}%</span>
                      </div>
                      <div
                        className="course-health__track"
                        role="progressbar"
                        aria-label={`${course.name} completion`}
                        aria-valuemin="0"
                        aria-valuemax="100"
                        aria-valuenow={course.completion}
                      >
                        <span style={{ width: `${course.completion}%` }} />
                      </div>
                      <p>{course.students} students · 3 sections</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <aside className="insight-card" id="insights" aria-labelledby="insights-title">
              <div className="insight-card__glow" aria-hidden="true" />
              <div className="insight-card__top">
                <span className="insight-card__icon" aria-hidden="true">
                  <Sparkles size={18} />
                </span>
                <span className="insight-card__tag">Weekly insight</span>
              </div>

              <h2 id="insights-title">Early check-ins are moving the needle.</h2>
              <p className="insight-card__copy">
                Students who met with an advisor in the first three weeks are completing courses
                at a higher rate than their peers.
              </p>

              <div className="insight-card__metric">
                <strong>+18%</strong>
                <span>course completion</span>
              </div>

              <div className="insight-card__footer">
                <span>Across 6 courses</span>
                <button className="insight-card__link" type="button">
                  Open insights
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <footer className="app-footer">
        <p>Northstar · Student success workspace</p>
        <p>Spring 2026 · Updated 2 min ago</p>
      </footer>
    </div>
  )
}

export default App
