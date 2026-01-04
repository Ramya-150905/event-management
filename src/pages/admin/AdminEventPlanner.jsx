import { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'

const emptyForm = {
  name: '',
  date: '',
  client: '',
  status: 'Upcoming',
  description: '',
}

function AdminEventPlanner() {
  const { events, addEvent, updateEvent, markCompleted, cardBase } =
    useOutletContext()
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)

  const statusBadge = (status) =>
    `rounded-full px-3 py-1 text-xs font-semibold ${
      status === 'Completed'
        ? 'bg-emerald-100 text-emerald-700'
        : 'bg-amber-100 text-amber-700'
    }`

  const handleSubmit = (event) => {
    event.preventDefault()
    if (editingId) {
      updateEvent(editingId, { ...form })
    } else {
      addEvent({ ...form })
    }
    setForm(emptyForm)
    setEditingId(null)
  }

  const startEdit = (event) => {
    setForm({
      name: event.name,
      date: event.date,
      client: event.client,
      status: event.status,
      description: event.description || '',
    })
    setEditingId(event.id)
  }

  const resetForm = () => {
    setForm(emptyForm)
    setEditingId(null)
  }

  useEffect(() => {
    if (!editingId) return
    const updated = events.find((ev) => ev.id === editingId)
    if (!updated) resetForm()
  }, [events, editingId])

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3">
        <p className="text-2xl font-semibold text-slate-900">Event Planner</p>
        <p className="text-sm text-slate-500">
          Add, edit, or complete events in one view
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className={`${cardBase} lg:col-span-1`}>
          <div className="flex items-center justify-between p-5 pb-2">
            <div>
              <p className="text-lg font-semibold text-slate-900">
                {editingId ? 'Edit Event' : 'Add New Event'}
              </p>
              <p className="text-sm text-slate-500">Capture key details</p>
            </div>
            {editingId && (
              <button
                onClick={resetForm}
                className="text-sm font-medium text-slate-600 underline"
              >
                Cancel edit
              </button>
            )}
          </div>
          <form className="space-y-4 p-5 pt-2" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">
                Event Name
              </label>
              <input
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
                value={form.name}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Date</label>
              <input
                type="date"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
                value={form.date}
                onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">
                Client Name
              </label>
              <input
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
                value={form.client}
                onChange={(e) => setForm((prev) => ({ ...prev, client: e.target.value }))}
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">
                Status
              </label>
              <select
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
                value={form.status}
                onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value }))}
              >
                <option>Upcoming</option>
                <option>Completed</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">
                Description (optional)
              </label>
              <textarea
                rows={3}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
                value={form.description}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, description: e.target.value }))
                }
              />
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                className="w-full rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                {editingId ? 'Update Event' : 'Add Event'}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-white"
              >
                Reset
              </button>
            </div>
          </form>
        </div>

        <div className={`${cardBase} lg:col-span-2`}>
          <div className="flex items-center justify-between p-5">
            <div>
              <p className="text-lg font-semibold text-slate-900">Event Table</p>
              <p className="text-sm text-slate-500">
                Edit or mark events completed
              </p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="border-t border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3">Event Name</th>
                  <th className="px-5 py-3">Date</th>
                  <th className="px-5 py-3">Client</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {events.map((event) => (
                  <tr key={event.id} className="hover:bg-slate-50/80">
                    <td className="px-5 py-3 font-semibold text-slate-900">
                      {event.name}
                    </td>
                    <td className="px-5 py-3 text-slate-600">{event.date}</td>
                    <td className="px-5 py-3 text-slate-600">{event.client}</td>
                    <td className="px-5 py-3">
                      <span className={statusBadge(event.status)}>
                        {event.status}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => startEdit(event)}
                          className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-white"
                        >
                          Edit
                        </button>
                        {event.status !== 'Completed' && (
                          <button
                            onClick={() => markCompleted(event.id)}
                            className="rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
                          >
                            Mark Completed
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminEventPlanner


