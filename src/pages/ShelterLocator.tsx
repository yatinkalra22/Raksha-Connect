import { useState } from 'react'

type Filters = {
  petFriendly: boolean
  medical: boolean
  capacity: 'any' | 'low' | 'medium' | 'high'
}

export default function ShelterLocator() {
  const [filters, setFilters] = useState<Filters>({ petFriendly: false, medical: false, capacity: 'any' })
  return (
    <main className="mx-auto max-w-7xl px-4">
      <h2 className="mt-6 text-2xl font-semibold">Shelter Locator</h2>

  <form className="mt-4 grid gap-4 rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4" aria-label="Shelter filters">
        <label className="flex items-center gap-2">
          <input type="checkbox" className="h-4 w-4" checked={filters.petFriendly} onChange={(e)=>setFilters(f=>({...f, petFriendly:e.target.checked}))} />
          <span>Pet-friendly</span>
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" className="h-4 w-4" checked={filters.medical} onChange={(e)=>setFilters(f=>({...f, medical:e.target.checked}))} />
          <span>Medical support</span>
        </label>
        <label className="flex items-center gap-2">
          <span>Capacity:</span>
          <select className="rounded border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark p-1" value={filters.capacity} onChange={(e)=>setFilters(f=>({...f, capacity:e.target.value as Filters['capacity']}))}>
            <option value="any">Any</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
      </form>

  <section className="mt-4 rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4">
        <h3 className="text-lg font-semibold">Results</h3>
  <p className="text-text-light dark:text-text-dark">No results yet. Connect APIs later.</p>
      </section>
    </main>
  )
}
