export default function Landing() {
  return (
    <section className="mx-auto mt-10 max-w-5xl px-4">
      <header className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-100">Raksha Connect</h1>
        <p className="mt-3 text-lg text-gray-700 dark:text-gray-300">
          Real-time emergency response platform for communities during natural disasters and crises.
          AI-powered hybrid search helps you find accurate, location-aware info about shelters, evacuation routes,
          medical services, and critical resources from live government data, social media, news, and community reports.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-lg border border-gray-200 dark:border-gray-800 p-5">
          <h2 className="text-xl font-semibold">Key Features</h2>
          <ul className="mt-3 list-disc pl-5 text-gray-700 dark:text-gray-300">
            <li>AI-powered hybrid search (Elastic + Vertex AI)</li>
            <li>Location-aware results with map overlays</li>
            <li>Live alerts and community reporting</li>
            <li>SOS quick action and accessibility-first UI</li>
          </ul>
        </div>
        <div className="rounded-lg border border-gray-200 dark:border-gray-800 p-5">
          <h2 className="text-xl font-semibold">Benefits</h2>
          <ul className="mt-3 list-disc pl-5 text-gray-700 dark:text-gray-300">
            <li>Faster decisions in crisis</li>
            <li>Trusted, aggregated sources</li>
            <li>Designed for clarity and speed</li>
            <li>Mobile-first and accessible</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
