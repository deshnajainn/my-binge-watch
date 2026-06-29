export default function Footer() {
  return (
    <footer className="mt-auto border-t border-red-900 bg-olive-400 py-4">
      <p className="text-center text-sm text-red-900">
        🍿 by Deshna Jain
      </p>

      <p className="text-center text-xs text-red-900/80">
        © {new Date().getFullYear()} My Binge Watch
      </p>
    </footer>
  );
}