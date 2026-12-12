import DashboardHeader from './components/DashboardHeader.jsx'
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
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
