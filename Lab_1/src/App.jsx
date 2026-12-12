import {
  BookOpenCheck,
  Download,
  GraduationCap,
  Search,
  SlidersHorizontal,
  TriangleAlert,
  UsersRound,
} from 'lucide-react'
import DashboardHeader from './components/DashboardHeader.jsx'
import StatBadge from './components/StatBadge.jsx'
import StudentCard from './components/StudentCard.jsx'
import { students } from './data/students.js'
import './App.css'

const navItems = [
  { label: 'Overview', href: '#overview', active: true },
  { label: 'Students', href: '#students' },
  { label: 'Courses', href: '#courses' },
  { label: 'Insights', href: '#insights' },
]

function App() {
  return (
    <div className="app-shell">
      <DashboardHeader
        title="Student Dashboard"
        tagline="A focused view of learner progress, performance, and the moments that matter this semester."
        navItems={navItems}
        semester="Spring 2026"
        advisorName="Nazmus Sadat"
        advisorRole="Academic advisor"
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
                Six learners with meaningful momentum, milestones, or moments that need your
                attention.
              </p>
            </div>

            <div className="section-toolbar">
              <button className="button button--subtle" type="button">
                <Search size={16} />
                Find a student
              </button>
              <button className="button button--subtle" type="button">
                <SlidersHorizontal size={16} />
                Filter
              </button>
            </div>
          </div>

          <div className="student-grid">
            {students.map((student) => (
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
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
