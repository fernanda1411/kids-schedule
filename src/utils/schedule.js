import { format, getDay } from 'date-fns'

const DAY_NAMES = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']

export function getTasksForDate(tasks, kidId, date) {
  const dayName = DAY_NAMES[getDay(date)]
  const isWeekday = getDay(date) >= 1 && getDay(date) <= 5
  const isWeekend = getDay(date) === 0 || getDay(date) === 6

  return tasks
    .filter((task) => {
      if (task.kidId !== kidId) return false
      const r = task.recurrence
      if (r === 'daily') return true
      if (r === 'weekdays') return isWeekday
      if (r === 'weekends') return isWeekend
      if (Array.isArray(r)) return r.includes(dayName)
      return false
    })
    .sort((a, b) => a.time.localeCompare(b.time))
}

export function isTaskCompleted(task, date) {
  const key = format(date, 'yyyy-MM-dd')
  return !!(task.completed && task.completed[key])
}

export function dateKey(date) {
  return format(date, 'yyyy-MM-dd')
}
