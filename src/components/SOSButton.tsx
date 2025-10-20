import { useEffect, useRef } from 'react'

interface Props {
  onActivate?: () => void
}

export default function SOSButton({ onActivate }: Props) {
  const btnRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.key === 's' || e.key === 'S') && (e.ctrlKey || e.metaKey)) {
        e.preventDefault()
        onActivate?.()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onActivate])

  return (
    <button
      ref={btnRef}
      className="fixed bottom-6 right-6 z-50 rounded-full bg-red-600 px-5 py-4 text-white shadow-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2"
      aria-label="Trigger SOS emergency action"
      onClick={() => onActivate?.()}
    >
      SOS
      <span className="sr-only"> Emergency Quick Button</span>
    </button>
  )
}
