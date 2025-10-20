import { Link, NavLink } from 'react-router-dom'

export default function NavBar() {
  const base = 'px-3 py-2 rounded-md text-sm font-medium';
  const active = 'bg-blue-600 text-white';
  const inactive = 'text-gray-900 dark:text-gray-100 hover:bg-blue-50 dark:hover:bg-gray-800 hover:text-blue-700';
  return (
    <nav className="border-b border-gray-200 dark:border-gray-800 bg-white/70 dark:bg-gray-900/70 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between" role="navigation" aria-label="Primary">
          <Link to="/" className="text-lg font-semibold text-blue-700 dark:text-blue-400">Raksha Connect</Link>
          <div className="flex gap-1">
            <NavLink to="/" end className={({isActive}) => `${base} ${isActive?active:inactive}`}>Home</NavLink>
            <NavLink to="/shelters" className={({isActive}) => `${base} ${isActive?active:inactive}`}>Shelter Locator</NavLink>
            <NavLink to="/routes" className={({isActive}) => `${base} ${isActive?active:inactive}`}>Evacuation Routes</NavLink>
            <NavLink to="/alerts" className={({isActive}) => `${base} ${isActive?active:inactive}`}>Alerts</NavLink>
            <NavLink to="/report" className={({isActive}) => `${base} ${isActive?active:inactive}`}>Report</NavLink>
          </div>
        </div>
      </div>
    </nav>
  )
}
