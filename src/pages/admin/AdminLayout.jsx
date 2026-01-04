import { useMemo, useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'

const menu = [
  { label: 'Dashboard', to: '/admin' },
  { label: 'Event Planner', to: '/admin/planner' },
  { label: 'Completed Events', to: '/admin/completed' },
  { label: 'Reviews', to: '/admin/reviews' },
  { label: 'Activity Log', to: '/admin/activity' },
]

const baseEvents = [
 {
    id: 1,
    name: "React Workshop",
    date: "2026-01-10",
    client: "Tech Minds Academy",
    status: "Completed",
    description: "Hands-on React workshop covering hooks, components, and state management.",
    review: "Very informative and beginner friendly.",
    image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159"
  },
  {
    id: 2,
    name: "Node.js Bootcamp",
    date: "2026-01-12",
    client: "CodeHub Solutions",
    status: "Completed",
    description: "Backend development using Node.js, Express, and MongoDB.",
    review: "Excellent real-time project explanation.",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c"
  },
  {
    id: 3,
    name: "UI/UX Design Meetup",
    date: "2026-01-15",
    client: "Design Studio X",
    status: "Completed",
    description: "Introduction to UI/UX principles and Figma hands-on session.",
    review: "Design concepts were explained clearly.",
    image: "https://images.unsplash.com/photo-1559028012-481c04fa702d"
  },
  {
    id: 4,
    name: "MongoDB Masterclass",
    date: "2026-01-18",
    client: "DataStack Corp",
    status: "Completed",
    description: "Schema design, indexing, and aggregation pipelines in MongoDB.",
    review: "Very helpful for backend developers.",
    image: "https://images.unsplash.com/photo-1629904853893-c2c8981a1dc5"
  },
  {
    id: 5,
    name: "Full Stack Hackathon",
    date: "2026-01-20",
    client: "Startup India",
    status: "Completed",
    description: "24-hour hackathon focusing on MERN stack solutions.",
    review: "Great teamwork and learning experience.",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c"
  },

  {
    id: 6,
    name: "JavaScript Deep Dive",
    date: "2026-01-22",
    client: "Web Wizards",
    status: "Completed",
    description: "Advanced JavaScript concepts including closures and async/await.",
    review: "Well structured and practical.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c"
  },
  {
    id: 7,
    name: "Python for Beginners",
    date: "2026-01-25",
    client: "LearnEase",
    status: "Completed",
    description: "Python basics with real-time examples.",
    review: "Easy to understand sessions.",
    image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935"
  },
  {
    id: 8,
    name: "AI & ML Seminar",
    date: "2026-01-28",
    client: "Future Tech Labs",
    status: "Upcoming",
    description: "Introduction to Artificial Intelligence and Machine Learning.",
    review: "Expected to be highly informative.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995"
  },
  {
    id: 9,
    name: "Web Development Crash Course",
    date: "2026-02-01",
    client: "SkillUp Academy",
    status: "Upcoming",
    description: "HTML, CSS, JavaScript fundamentals in one day.",
    review: "High demand among students.",
    image: "https://images.unsplash.com/photo-1505238680356-667803448bb6"
  },
  {
    id: 10,
    name: "Startup Pitch Event",
    date: "2026-02-03",
    client: "Angel Network",
    status: "Upcoming",
    description: "Platform for startups to pitch innovative ideas.",
    review: "Great opportunity for entrepreneurs.",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df"
  },

  {
    id: 11,
    name: "Cloud Computing Workshop",
    date: "2026-02-05",
    client: "AWS Community",
    status: "Upcoming",
    description: "Basics of cloud services and deployment.",
    review: "Highly recommended for freshers.",
    image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9"
  },
  {
    id: 12,
    name: "Cyber Security Awareness",
    date: "2026-02-08",
    client: "SecureNet",
    status: "Upcoming",
    description: "Understanding cyber threats and safety measures.",
    review: "Important topic for all developers.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b"
  },
  {
    id: 13,
    name: "DevOps Essentials",
    date: "2026-02-10",
    client: "CloudOps",
    status: "Upcoming",
    description: "CI/CD pipelines and Docker basics.",
    review: "Practical DevOps knowledge.",
    image: "https://images.unsplash.com/photo-1600267175161-cfaa711b4a81"
  },
  {
    id: 14,
    name: "Mobile App Development",
    date: "2026-02-12",
    client: "Appify",
    status: "Upcoming",
    description: "Building mobile apps using React Native.",
    review: "Great for frontend developers.",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
  },
  {
    id: 15,
    name: "Data Science Bootcamp",
    date: "2026-02-15",
    client: "Data Minds",
    status: "Upcoming",
    description: "Data analysis and visualization techniques.",
    review: "Very career oriented.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71"
  },

  {
    id: 16,
    name: "Blockchain Basics",
    date: "2026-02-18",
    client: "CryptoLearn",
    status: "Upcoming",
    description: "Understanding blockchain technology.",
    review: "Beginner friendly session.",
    image: "https://images.unsplash.com/photo-1621504450181-5d356f61d307"
  },
  {
    id: 17,
    name: "Digital Marketing Seminar",
    date: "2026-02-20",
    client: "MarketPro",
    status: "Upcoming",
    description: "SEO, SEM, and social media marketing.",
    review: "Useful for startups.",
    image: "https://images.unsplash.com/photo-1557838923-2985c318be48"
  },
  {
    id: 18,
    name: "Software Testing Workshop",
    date: "2026-02-22",
    client: "QA Experts",
    status: "Upcoming",
    description: "Manual and automation testing basics.",
    review: "Good foundation for testers.",
    image: "https://images.unsplash.com/photo-1581092334494-1b33c43f7b35"
  },
  {
    id: 19,
    name: "Career Guidance Webinar",
    date: "2026-02-25",
    client: "CareerPath",
    status: "Upcoming",
    description: "Career planning for IT students.",
    review: "Motivational and informative.",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
  },
  {
    id: 20,
    name: "Open Source Contribution Day",
    date: "2026-02-28",
    client: "GitHub Community",
    status: "Upcoming",
    description: "Learn how to contribute to open source projects.",
    review: "Excellent community experience.",
    image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb"
  }
]

function AdminLayout() {
  const navigate = useNavigate()
  const [events, setEvents] = useState(baseEvents)
  const [activity, setActivity] = useState(() =>
    baseEvents
      .filter((event) => event.status === 'Completed')
      .map((event) => ({
        id: `log-${event.id}`,
        message: `Event ${event.name} marked as completed`,
        timestamp: new Date().toISOString(),
      }))
  )

  const addLog = (message) =>
    setActivity((prev) => [
      { id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(), message, timestamp: new Date().toISOString() },
      ...prev,
    ])

  const addEvent = (event) => {
    const newEvent = { ...event, id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString() }
    setEvents((prev) => [...prev, newEvent])
    addLog(`Event ${event.name} added`)
  }

  const updateEvent = (id, updates) => {
    setEvents((prev) =>
      prev.map((event) => (event.id === id ? { ...event, ...updates } : event))
    )
    addLog(`Event ${updates.name || 'An event'} edited`)
  }

  const markCompleted = (id) => {
    setEvents((prev) =>
      prev.map((event) =>
        event.id === id ? { ...event, status: 'Completed' } : event
      )
    )
    const completed = events.find((event) => event.id === id)
    addLog(`Event ${completed?.name || id} marked as completed`)
  }

  const upsertReview = (id, review) => {
    setEvents((prev) =>
      prev.map((event) => (event.id === id ? { ...event, review } : event))
    )
    const reviewed = events.find((event) => event.id === id)
    addLog(`Review edited for ${reviewed?.name || id}`)
  }

  const stats = useMemo(() => {
    const total = events.length
    const completed = events.filter((event) => event.status === 'Completed').length
    const upcoming = total - completed
    return { total, completed, upcoming }
  }, [events])

  const cardBase = 'bg-white border border-slate-200 rounded-2xl shadow-sm'

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="flex">
        <aside className="hidden w-64 flex-shrink-0 border-r border-slate-200 bg-white/90 backdrop-blur lg:flex">
          <div className="flex w-full flex-col gap-8 p-6">
            <div>
              <p className="text-lg font-semibold text-slate-900">Admin Panel</p>
              <p className="text-sm text-slate-500">Event Management</p>
            </div>
            <nav className="flex flex-col gap-2">
              {menu.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `rounded-xl px-3 py-2 text-sm font-medium transition hover:bg-slate-100 ${
                      isActive
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'text-slate-700'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div className={`${cardBase} p-4`}>
              <p className="text-sm font-semibold text-slate-700">At a glance</p>
              <div className="mt-3 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Total Events</span>
                  <span className="font-semibold">{stats.total}</span>
                </div>
                <div className="flex justify-between">
                  <span>Upcoming</span>
                  <span className="font-semibold text-amber-600">
                    {stats.upcoming}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Completed</span>
                  <span className="font-semibold text-emerald-600">
                    {stats.completed}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </aside>

        <div className="flex min-h-screen flex-1 flex-col ">
          <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur bg-blue-300">
            <div className="flex items-center justify-between px-6 py-4">
              <div className="flex items-center gap-3">
               <div className="h-11 w-11 rounded-2xl overflow-hidden bg-slate-900">
  <img
    src="https://image2url.com/images/1765605529285-33771fe9-cd34-4e39-b0c1-ff618c97aa26.png"
    alt="Profile"
    className="h-full w-full object-cover bg-blue-300"
  />
</div>
                <div>
                  <p className="text-3xl text-slate-950 font-extrabold">AaRaN Events</p>
                  <p className="text-base font-semibold text-slate-900">
                    Admin Planner
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 sm:flex">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Live
                </div>
                <button
                  onClick={() => navigate('/admin/login')}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  Logout
                </button>
              </div>
            </div>
          </header>

          <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
            <Outlet
              context={{
                events,
                activity,
                addEvent,
                updateEvent,
                markCompleted,
                upsertReview,
                addLog,
                cardBase,
              }}
            />
          </main>
        </div>
      </div>
    </div>
  )
}

export default AdminLayout

