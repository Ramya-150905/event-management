import { useOutletContext } from 'react-router-dom'

function AdminReviews() {
  const { events, cardBase } = useOutletContext()
  const reviewed = events.filter((event) => event.review)

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3">
        <p className="text-2xl font-semibold text-slate-900">Reviews</p>
        <p className="text-sm text-slate-500">
          Feedback across completed events
        </p>
      </div>

      {reviewed.length === 0 ? (
        <p className="text-sm text-slate-500">
          No reviews yet. Add reviews from the Completed Events page.
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {reviewed.map((event) => (
            <div key={event.id} className={`${cardBase} p-5`}>
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-slate-900">
                    {event.name}
                  </p>
                  <p className="text-xs text-slate-500">{event.client}</p>
                </div>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                  ★ {event.review?.rating}/5
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-700">{event.review?.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default AdminReviews


