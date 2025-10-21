import { useState } from 'react'

export default function CommunityReporting() {
  const [description, setDescription] = useState('')
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert(`Report submitted (mock): ${description}`)
    setDescription('')
  }
  return (
    <main className="mx-auto max-w-7xl px-4">
      <h2 className="mt-6 text-2xl font-semibold">Community Reporting</h2>
  <form onSubmit={handleSubmit} className="mt-4 rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4" aria-label="Submit community report">
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Description</span>
          <textarea
            className="w-full rounded border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark p-2"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe what you observed..."
            required
          />
        </label>
        <button
          type="submit"
          className="mt-3 rounded-md bg-primary text-text-dark px-4 py-2 hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary-light focus:ring-offset-2"
        >
          Submit Report
        </button>
      </form>
  <section className="mt-6 rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4">
        <h3 className="text-lg font-semibold">Recent Reports</h3>
  <p className="mt-2 text-text-light dark:text-text-dark">No reports to display. Backend integration pending.</p>
      </section>
    </main>
  )
}
