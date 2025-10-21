export default function Footer() {
  return (
    <footer className="mt-16 border-t border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark py-8 text-center text-sm text-text-light dark:text-text-dark" role="contentinfo">
      <p>
        © {new Date().getFullYear()} Raksha Connect. Built for communities to respond faster in emergencies.
      </p>
    </footer>
  );
}
