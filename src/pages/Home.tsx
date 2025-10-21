export default function Home() {
  return (
    <main className="mx-auto max-w-7xl px-4">
      <section className="mt-6 rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4">
        <h2 className="text-xl font-semibold text-text-light dark:text-text-dark">Map</h2>
        <div className="mt-3 h-56 w-full rounded-md bg-surface-light dark:bg-surface-dark" role="img" aria-label="Map placeholder" />
      </section>
      <section className="mt-6 rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4">
        <h2 className="text-xl font-semibold text-text-light dark:text-text-dark">Live Alerts</h2>
        <ul className="mt-2 list-disc pl-6 text-text-light dark:text-text-dark">
          <li>Alert placeholder 1</li>
          <li>Alert placeholder 2</li>
        </ul>
      </section>
      <section className="mt-6 rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4">
        <h2 className="text-xl font-semibold text-text-light dark:text-text-dark">Hero</h2>
        <p className="text-text-light dark:text-text-dark">Stay informed. Stay safe.</p>
      </section>
    </main>
  )
}
