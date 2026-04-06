import { isTaskCompleted } from '../utils/schedule'

const RECURRENCE_LABEL = {
  daily: 'Every day',
  weekdays: 'Weekdays',
  weekends: 'Weekends',
}

function recurrenceLabel(r) {
  if (RECURRENCE_LABEL[r]) return RECURRENCE_LABEL[r]
  if (Array.isArray(r)) return r.map((d) => d.charAt(0).toUpperCase() + d.slice(1, 3)).join(', ')
  return ''
}

export default function TaskCard({ task, date, dateKey, onToggle, onEdit, onDelete }) {
  const done = isTaskCompleted(task, date)

  return (
    <div
      className={`flex items-start gap-3 p-3 rounded-xl border transition-all ${
        done ? 'bg-green-50 border-green-200' : 'bg-white border-gray-200'
      }`}
    >
      <button
        onClick={() => onToggle(task.id, dateKey)}
        className={`mt-0.5 w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-colors ${
          done ? 'bg-green-500 border-green-500' : 'border-gray-300 hover:border-green-400'
        }`}
      >
        {done && (
          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium ${done ? 'line-through text-gray-400' : 'text-gray-800'}`}>
          {task.title}
        </p>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs text-gray-400">{task.time}</span>
          {task.duration && (
            <span className="text-xs text-gray-400">{task.duration} min</span>
          )}
          <span className="text-xs text-gray-400 truncate">{recurrenceLabel(task.recurrence)}</span>
        </div>
      </div>

      <div className="flex gap-1 flex-shrink-0">
        <button
          onClick={() => onEdit(task)}
          className="p-1 text-gray-400 hover:text-blue-500 rounded"
          title="Edit"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536M9 13l6.5-6.5a2 2 0 012.828 2.828L11.828 15.828A2 2 0 0110 16.414V19h2.586a2 2 0 001.414-.586l6.5-6.5" />
          </svg>
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="p-1 text-gray-400 hover:text-red-500 rounded"
          title="Delete"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  )
}
