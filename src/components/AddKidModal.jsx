import { useState } from 'react'

const COLORS = [
  { label: 'Red', value: 'bg-red-400' },
  { label: 'Blue', value: 'bg-blue-400' },
  { label: 'Green', value: 'bg-green-400' },
  { label: 'Yellow', value: 'bg-yellow-400' },
  { label: 'Purple', value: 'bg-purple-400' },
  { label: 'Pink', value: 'bg-pink-400' },
  { label: 'Orange', value: 'bg-orange-400' },
  { label: 'Teal', value: 'bg-teal-400' },
]

export default function AddKidModal({ onAdd, onClose }) {
  const [name, setName] = useState('')
  const [color, setColor] = useState(COLORS[0].value)

  function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim()) return
    onAdd({ name: name.trim(), color })
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-sm mx-4">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Add a Kid</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input
              autoFocus
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="e.g. Emma"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Color</label>
            <div className="flex flex-wrap gap-2">
              {COLORS.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => setColor(c.value)}
                  className={`w-8 h-8 rounded-full ${c.value} ${
                    color === c.value ? 'ring-2 ring-offset-2 ring-gray-600' : ''
                  }`}
                  title={c.label}
                />
              ))}
            </div>
          </div>
          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2 rounded-lg border border-gray-300 text-gray-600 text-sm font-medium hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2 rounded-lg bg-blue-500 text-white text-sm font-medium hover:bg-blue-600"
            >
              Add
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
