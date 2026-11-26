import { useState } from 'react'
import { saveRating } from '../api/stores.js'

export default function RatingControl({ store, onSaved }) {
  const [value, setValue] = useState(store.userRating === null ? '' : String(store.userRating))
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()

    if (!value) {
      setError('Choose a rating')
      return
    }

    setSaving(true)
    setError('')

    try {
      await saveRating(store.id, Number(value))
      onSaved()
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to save the rating')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="flex flex-wrap items-center gap-2" onSubmit={handleSubmit}>
      <select
        className="w-auto rounded-md border border-slate-300 bg-white px-2 py-1.5 text-sm"
        aria-label={`Rating for ${store.name}`}
        value={value}
        onChange={(event) => setValue(event.target.value)}
      >
        <option value="">Select</option>
        {[1, 2, 3, 4, 5].map((rating) => (
          <option key={rating} value={rating}>
            {rating}
          </option>
        ))}
      </select>
      <button
        type="submit"
        className="rounded-md bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 disabled:cursor-default disabled:opacity-60"
        disabled={saving}
      >
        {saving ? 'Saving...' : store.userRating === null ? 'Submit' : 'Update'}
      </button>
      {error && <span className="w-full text-xs text-red-700">{error}</span>}
    </form>
  )
}
