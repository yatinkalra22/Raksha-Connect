export default function Home() {
  return (
    <main className="mx-auto max-w-7xl px-4">
      <section className="mt-6 rounded-lg border border-gray-200 dark:border-gray-800 p-4">
        <h2 className="text-xl font-semibold">Map</h2>
        <div className="mt-3 h-56 w-full rounded-md bg-gray-100 dark:bg-gray-800" role="img" aria-label="Map placeholder" />
      </section>
      <section className="mt-6 rounded-lg border border-gray-200 dark:border-gray-800 p-4">
        <h2 className="text-xl font-semibold">Live Alerts</h2>
        <ul className="mt-2 list-disc pl-6 text-gray-700 dark:text-gray-300">
          <li>Alert placeholder 1</li>
          <li>Alert placeholder 2</li>
        </ul>
      </section>
      <section className="mt-6 rounded-lg border border-gray-200 dark:border-gray-800 p-4">
        <h2 className="text-xl font-semibold">Hero</h2>
        <p className="text-gray-700 dark:text-gray-300">Stay informed. Stay safe.</p>
      </section>
    </main>
  )
}
