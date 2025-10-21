
import { Link, NavLink } from 'react-router-dom'
import { useEffect, useState } from 'react'

export default function NavBar() {
  const base = 'px-3 py-2 rounded-md text-sm font-medium transition-colors';
  const active = 'bg-primary text-white shadow-sm';
  const inactive = 'text-text-light dark:text-text-dark hover:bg-surface-light dark:hover:bg-surface-dark hover:text-primary';

  // Theme toggle logic
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('theme') as 'light' | 'dark') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    }
    return 'light';
  });

    useEffect(() => {
      const html = document.documentElement;
      if (theme === 'dark') {
        html.classList.add('dark');
        html.style.backgroundColor = 'rgb(18,18,20)';
      } else {
        html.classList.remove('dark');
        html.style.backgroundColor = 'rgb(255,255,255)';
      }
      localStorage.setItem('theme', theme);
    }, [theme]);

  const toggleTheme = () => setTheme(t => (t === 'dark' ? 'light' : 'dark'));

  return (
    <nav className="border-b border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark sticky top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between" role="navigation" aria-label="Primary">
          <Link to="/" className="text-lg font-semibold text-primary">Raksha Connect</Link>
          <div className="flex gap-1 items-center">
            <NavLink to="/" end className={({isActive}) => `${base} ${isActive?active:inactive}`}>Home</NavLink>
            <NavLink to="/shelters" className={({isActive}) => `${base} ${isActive?active:inactive}`}>Shelter Locator</NavLink>
            <NavLink to="/routes" className={({isActive}) => `${base} ${isActive?active:inactive}`}>Evacuation Routes</NavLink>
            <NavLink to="/alerts" className={({isActive}) => `${base} ${isActive?active:inactive}`}>Alerts</NavLink>
            <NavLink to="/report" className={({isActive}) => `${base} ${isActive?active:inactive}`}>Report</NavLink>
            <button
              onClick={toggleTheme}
              className="ml-3 px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-primary text-sm font-medium border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-text-light dark:text-text-dark"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? '🌙 Dark' : '☀️ Light'}
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
