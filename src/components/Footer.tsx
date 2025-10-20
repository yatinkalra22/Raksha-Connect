export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-200 dark:border-gray-800 py-8 text-center text-sm text-gray-600 dark:text-gray-300" role="contentinfo">
      <p>
        © {new Date().getFullYear()} Raksha Connect. Built for communities to respond faster in emergencies.
      </p>
    </footer>
  );
}
