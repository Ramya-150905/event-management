import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'

const initialDraft = { eventId: '', text: '', rating: 5 }

function AdminCompletedEvents() {
  const { events, upsertReview, cardBase } = useOutletContext()
  const completed = events.filter((event) => event.status === 'Completed')
  const [draft, setDraft] = useState(initialDraft)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!draft.eventId) return
    upsertReview(draft.eventId, { text: draft.text, rating: Number(draft.rating) })
    setDraft(initialDraft)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3">
        <p className="text-2xl font-semibold text-slate-900">Completed Events</p>
        <p className="text-sm text-slate-500">
          Track wrap-ups and capture reviews
        </p>
      </div>

      <div className={`${cardBase} p-5`}>
        <form
          onSubmit={handleSubmit}
          className="grid gap-4 md:grid-cols-3 md:items-end"
        >
          <div className="space-y-2 md:col-span-1">
            <label className="text-sm font-medium text-slate-700">
              Select Event
            </label>
            <select
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
              value={draft.eventId}
              onChange={(e) => setDraft((prev) => ({ ...prev, eventId: e.target.value }))}
              required
            >
              <option value="">Choose event</option>
              {completed.map((event) => (
                <option key={event.id} value={event.id}>
                  {event.name}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-2 md:col-span-1">
            <label className="text-sm font-medium text-slate-700">Review</label>
            <input
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
              value={draft.text}
              onChange={(e) => setDraft((prev) => ({ ...prev, text: e.target.value }))}
              placeholder="Great experience..."
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Rating</label>
            <input
              type="number"
              min={1}
              max={5}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
              value={draft.rating}
              onChange={(e) => setDraft((prev) => ({ ...prev, rating: e.target.value }))}
              required
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 md:col-span-3 md:w-fit"
          >
            Save Review
          </button>
        </form>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {completed.length === 0 && (
          <p className="text-sm text-slate-500">
            No completed events yet. Mark events as completed to review them.
          </p>
        )}
        {completed.map((event) => (
          <div key={event.id} className={`${cardBase} p-5`}>
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <p className="text-sm font-semibold text-slate-900">
                  {event.name}
                </p>
                <p className="text-xs text-slate-500">{event.date}</p>
                <p className="text-xs text-slate-500">Client: {event.client}</p>
              </div>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                Completed
              </span>
            </div>
            <div className="mt-4 space-y-2 rounded-xl bg-slate-50 p-3">
              <p className="text-xs uppercase tracking-wide text-slate-500">
                Review
              </p>
              <p className="text-sm text-slate-700">
                {event.review?.text || 'No review yet'}
              </p>
              {event.review?.rating && (
                <p className="text-xs font-semibold text-amber-600">
                  ★ {event.review.rating}/5
                </p>
              )}
            </div>
            <button
              onClick={() =>
                setDraft({
                  eventId: event.id,
                  text: event.review?.text || '',
                  rating: event.review?.rating || 5,
                })
              }
              className="mt-4 rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-white"
            >
              {event.review ? 'Edit Review' : 'Add Review'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AdminCompletedEvents


