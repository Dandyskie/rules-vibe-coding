export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white py-12">
      <div className="container mx-auto px-4 md:px-8 text-center text-gray-500">
        <p className="text-sm font-medium">
          &copy; {new Date().getFullYear()} Panduan AI Agent Antigravity. Built with Clean Architecture & Modern UI.
        </p>
      </div>
    </footer>
  );
}
