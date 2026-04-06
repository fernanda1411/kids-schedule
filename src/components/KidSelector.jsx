export default function KidSelector({ kids, selectedId, onSelect, onAdd, onRemove }) {
  return (
    <div className="flex items-center gap-2 mb-6 flex-wrap">
      {kids.map((kid) => (
        <div key={kid.id} className="relative group">
          <button
            onClick={() => onSelect(kid.id)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
              selectedId === kid.id
                ? 'bg-gray-800 text-white shadow-sm'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <span
              className={`w-5 h-5 rounded-full flex-shrink-0 ${kid.color}`}
            />
            {kid.name}
          </button>
          {selectedId === kid.id && (
            <button
              onClick={() => {
                if (confirm(`Remove ${kid.name}? All their tasks will be deleted.`)) {
                  onRemove(kid.id)
                }
              }}
              className="absolute -top-1 -right-1 w-4 h-4 bg-red-400 text-white rounded-full text-xs hidden group-hover:flex items-center justify-center leading-none"
              title="Remove kid"
            >
              ×
            </button>
          )}
        </div>
      ))}
      <button
        onClick={onAdd}
        className="px-3 py-1.5 rounded-full text-sm font-medium bg-blue-50 text-blue-500 hover:bg-blue-100 transition-colors"
      >
        + Add kid
      </button>
    </div>
  )
}
