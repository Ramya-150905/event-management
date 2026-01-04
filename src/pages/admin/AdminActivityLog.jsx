import { useOutletContext } from 'react-router-dom'

function AdminActivityLog() {
  const { activity, cardBase } = useOutletContext()

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3">
        <p className="text-2xl font-semibold text-slate-900">Activity Log</p>
        <p className="text-sm text-slate-500">
          Automatic tracking for adds, edits, completions, and reviews
        </p>
      </div>

      <div className={`${cardBase} p-0`}>
        {activity.length === 0 ? (
          <p className="px-5 py-6 text-sm text-slate-500">
            No activity yet. Actions on events and reviews will appear here.
          </p>
        ) : (
          <ul className="divide-y divide-slate-200">
            {activity.map((log) => (
              <li key={log.id} className="px-5 py-4">
                <p className="text-sm font-semibold text-slate-900">
                  {log.message}
                </p>
                <p className="text-xs text-slate-500">
                  {new Date(log.timestamp).toLocaleString()}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default AdminActivityLog


