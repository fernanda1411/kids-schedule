import { useState } from 'react'
import { format, addDays, subDays, isToday } from 'date-fns'
import { getTasksForDate, dateKey } from '../utils/schedule'
import TaskCard from './TaskCard'
import AddTaskModal from './AddTaskModal'

const CATEGORIES = ['morning', 'afternoon', 'evening']
const CATEGORY_ICONS = { morning: '☀️', afternoon: '🌤️', evening: '🌙' }

export default function DaySchedule({ kid, tasks, onToggle, onAdd, onUpdate, onDelete }) {
  const [date, setDate] = useState(new Date())
  const [showAdd, setShowAdd] = useState(false)
  const [editTask, setEditTask] = useState(null)

  const key = dateKey(date)
  const dayTasks = getTasksForDate(tasks, kid.id, date)

  const grouped = CATEGORIES.reduce((acc, cat) => {
    acc[cat] = dayTasks.filter((t) => t.category === cat)
    return acc
  }, {})

  const total = dayTasks.length
  const done = dayTasks.filter((t) => t.completed && t.completed[key]).length

  return (
    <div className="flex-1 min-h-0">
      {/* Date navigation */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setDate(subDays(date, 1))}
          className="p-2 rounded-lg hover:bg-gray-100 text-gray-600"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div className="text-center">
          <p className="text-sm font-semibold text-gray-800">
            {isToday(date) ? 'Today' : format(date, 'EEEE')}
          </p>
          <p className="text-xs text-gray-400">{format(date, 'MMMM d, yyyy')}</p>
        </div>
        <button
          onClick={() => setDate(addDays(date, 1))}
          className="p-2 rounded-lg hover:bg-gray-100 text-gray-600"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Progress bar */}
      {total > 0 && (
        <div className="mb-4">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>{done} / {total} tasks done</span>
            <span>{Math.round((done / total) * 100)}%</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-green-400 rounded-full transition-all duration-300"
              style={{ width: `${(done / total) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Task groups */}
      <div className="space-y-4 overflow-y-auto pb-4">
        {CATEGORIES.map((cat) => (
          <div key={cat}>
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2 flex items-center gap-1">
              <span>{CATEGORY_ICONS[cat]}</span> {cat}
            </h3>
            {grouped[cat].length > 0 ? (
              <div className="space-y-2">
                {grouped[cat].map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    date={date}
                    dateKey={key}
                    onToggle={onToggle}
                    onEdit={(t) => setEditTask(t)}
                    onDelete={onDelete}
                  />
                ))}
              </div>
            ) : (
              <p className="text-xs text-gray-300 italic pl-1">No tasks</p>
            )}
          </div>
        ))}
      </div>

      {/* Add task button */}
      <button
        onClick={() => setShowAdd(true)}
        className="mt-4 w-full py-2.5 border-2 border-dashed border-gray-200 rounded-xl text-sm text-gray-400 hover:border-blue-300 hover:text-blue-400 transition-colors"
      >
        + Add task
      </button>

      {showAdd && (
        <AddTaskModal
          kidId={kid.id}
          onSave={onAdd}
          onClose={() => setShowAdd(false)}
        />
      )}

      {editTask && (
        <AddTaskModal
          kidId={kid.id}
          task={editTask}
          onSave={(updated) => onUpdate(editTask.id, updated)}
          onClose={() => setEditTask(null)}
        />
      )}
    </div>
  )
}
