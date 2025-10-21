export default function AlertsDashboard() {
  return (
    <main className="mx-auto max-w-7xl px-4">
      <h2 className="mt-6 text-2xl font-semibold text-text-light dark:text-text-dark">Alerts Dashboard</h2>
      <div className="mt-4 space-y-3">
        <div className="rounded-lg border-l-4 border-accent bg-accent-light/10 p-4">
          <h3 className="font-semibold text-accent-dark dark:text-accent">Critical Alert</h3>
          <p className="text-sm text-accent-dark dark:text-accent-light">Placeholder for real-time government alert.</p>
        </div>
        <div className="rounded-lg border-l-4 border-primary bg-primary-light/10 p-4">
          <h3 className="font-semibold text-primary-dark dark:text-primary">Warning</h3>
          <p className="text-sm text-primary-dark dark:text-primary-light">Placeholder for social media feed.</p>
        </div>
        <div className="rounded-lg border-l-4 border-surface-dark bg-surface-light/10 dark:bg-surface-dark/10 p-4">
          <h3 className="font-semibold text-text-light dark:text-text-dark">Info</h3>
          <p className="text-sm text-text-light dark:text-text-dark">Placeholder for news updates.</p>
        </div>
      </div>
    </main>
  )
}
