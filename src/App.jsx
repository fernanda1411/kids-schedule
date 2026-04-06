import { useState } from 'react'
import { useSchedule } from './hooks/useSchedule'
import KidSelector from './components/KidSelector'
import DaySchedule from './components/DaySchedule'
import AddKidModal from './components/AddKidModal'

export default function App() {
  const { kids, tasks, addKid, removeKid, addTask, updateTask, removeTask, toggleComplete } =
    useSchedule()
  const [selectedKidId, setSelectedKidId] = useState(() => kids[0]?.id ?? null)
  const [showAddKid, setShowAddKid] = useState(false)

  const selectedKid = kids.find((k) => k.id === selectedKidId)

  function handleAddKid(kid) {
    addKid(kid)
    // auto-select the new kid (id not known yet, will be set on next render via effect)
  }

  function handleRemoveKid(kidId) {
    removeKid(kidId)
    const remaining = kids.filter((k) => k.id !== kidId)
    setSelectedKidId(remaining[0]?.id ?? null)
  }

  // If no kid is selected but there are kids, auto-select the first
  if (!selectedKidId && kids.length > 0) {
    setSelectedKidId(kids[0].id)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-lg mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Kids Schedule</h1>
          <p className="text-sm text-gray-400">Daily routines made easy</p>
        </div>

        {/* Kid selector */}
        <KidSelector
          kids={kids}
          selectedId={selectedKidId}
          onSelect={setSelectedKidId}
          onAdd={() => setShowAddKid(true)}
          onRemove={handleRemoveKid}
        />

        {/* Schedule */}
        {selectedKid ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
            <div className="flex items-center gap-2 mb-4">
              <span className={`w-4 h-4 rounded-full ${selectedKid.color}`} />
              <h2 className="text-base font-semibold text-gray-700">{selectedKid.name}'s Day</h2>
            </div>
            <DaySchedule
              kid={selectedKid}
              tasks={tasks}
              onToggle={toggleComplete}
              onAdd={addTask}
              onUpdate={updateTask}
              onDelete={removeTask}
            />
          </div>
        ) : (
          <div className="text-center py-20 text-gray-400">
            <p className="text-4xl mb-3">👦👧</p>
            <p className="text-sm">Add a kid to get started</p>
          </div>
        )}
      </div>

      {showAddKid && (
        <AddKidModal
          onAdd={handleAddKid}
          onClose={() => setShowAddKid(false)}
        />
      )}
    </div>
  )
}
