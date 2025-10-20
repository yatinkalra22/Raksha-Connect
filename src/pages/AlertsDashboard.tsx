export default function AlertsDashboard() {
  return (
    <main className="mx-auto max-w-7xl px-4">
      <h2 className="mt-6 text-2xl font-semibold">Alerts Dashboard</h2>
      <div className="mt-4 space-y-3">
        <div className="rounded-lg border-l-4 border-red-600 bg-red-50 dark:bg-red-950/30 p-4">
          <h3 className="font-semibold text-red-900 dark:text-red-200">Critical Alert</h3>
          <p className="text-sm text-red-800 dark:text-red-300">Placeholder for real-time government alert.</p>
        </div>
        <div className="rounded-lg border-l-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-950/30 p-4">
          <h3 className="font-semibold text-yellow-900 dark:text-yellow-200">Warning</h3>
          <p className="text-sm text-yellow-800 dark:text-yellow-300">Placeholder for social media feed.</p>
        </div>
        <div className="rounded-lg border-l-4 border-blue-500 bg-blue-50 dark:bg-blue-950/30 p-4">
          <h3 className="font-semibold text-blue-900 dark:text-blue-200">Info</h3>
          <p className="text-sm text-blue-800 dark:text-blue-300">Placeholder for news updates.</p>
        </div>
      </div>
    </main>
  )
}
