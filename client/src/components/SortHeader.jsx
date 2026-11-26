export default function SortHeader({ field, label, sortBy, order, onSort }) {
  const active = sortBy === field

  return (
    <th className="bg-slate-50 px-4 py-3 text-left text-xs font-semibold text-slate-600">
      <button
        type="button"
        className="bg-transparent p-0 text-xs font-semibold text-slate-600 hover:text-blue-700"
        onClick={() => onSort(field)}
      >
        {label}
        {active && <span className="text-blue-700">{order === 'asc' ? ' ↑' : ' ↓'}</span>}
      </button>
    </th>
  )
}
