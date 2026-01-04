import { useOutletContext } from 'react-router-dom'

function AdminDashboard() {
  const { events, markCompleted, updateEvent, cardBase } = useOutletContext()

  const total = events.length
  const completed = events.filter((event) => event.status === 'Completed')
    .length
  const upcomingEvents = events.filter((event) => event.status !== 'Completed')
  const upcomingCount = upcomingEvents.length

  const statusBadge = (status) =>
    `rounded-full px-3 py-1 text-xs font-semibold ${
      status === 'Completed'
        ? 'bg-emerald-100 text-emerald-700'
        : 'bg-amber-100 text-amber-700'
    }`

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3">
        <p className="text-2xl font-semibold text-slate-900">Dashboard</p>
        <p className="text-sm text-slate-500">
          Quick health check across your events
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className={`${cardBase} p-5`}>
          <p className="text-sm text-slate-500">Total Events</p>
          <p className="mt-2 text-3xl font-semibold text-slate-900">{total}</p>
        </div>
        <div className={`${cardBase} p-5`}>
          <p className="text-sm text-slate-500">Upcoming</p>
          <p className="mt-2 text-3xl font-semibold text-amber-600">
            {upcomingCount}
          </p>
        </div>
        <div className={`${cardBase} p-5`}>
          <p className="text-sm text-slate-500">Completed</p>
          <p className="mt-2 text-3xl font-semibold text-emerald-600">
            {completed}
          </p>
        </div>
      </div>

      <div className={`${cardBase} p-5`}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-lg font-semibold text-slate-900">Quick Edit</p>
            <p className="text-sm text-slate-500">
              Update status without opening the planner
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {upcomingEvents.length === 0 && (
            <p className="text-sm text-slate-500">
              All caught up! No upcoming events to update.
            </p>
          )}
          {upcomingEvents.map((event) => (
            <div
              key={event.id}
              className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-slate-50 p-4"
            >
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-slate-900">
                    {event.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {event.date} · {event.client}
                  </p>
                </div>
                <span className={statusBadge(event.status)}>{event.status}</span>
              </div>
              <div className="flex flex-wrap gap-2 text-sm">
                <button
                  onClick={() => markCompleted(event.id)}
                  className="rounded-lg bg-slate-900 px-3 py-2 text-white transition hover:bg-slate-800"
                >
                  Mark as Completed
                </button>
                <button
                  onClick={() =>
                    updateEvent(event.id, {
                      date: new Date(
                        new Date(event.date).setDate(
                          new Date(event.date).getDate() + 1
                        )
                      )
                        .toISOString()
                        .slice(0, 10),
                    })
                  }
                  className="rounded-lg border border-slate-300 px-3 py-2 text-slate-700 transition hover:bg-white"
                >
                  Push Date +1
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard


