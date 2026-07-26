import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen">
        <nav className="w-64 p-12">
          <h1 className="text-xl font-bold mb-12 tracking-tight">ADDY</h1>

          <div className="space-y-2">
            <a href="/" className="nav-link">
              Home
            </a>

            <a href="/about" className="nav-link">
              About
            </a>

            <a href="/experience" className="nav-link">
              Experience
            </a>

            <a href="/skills" className="nav-link">
              Skills
            </a>

            <a href="/contact" className="nav-link">
              Contact
            </a>
          </div>
        </nav>

        <div className="flex flex-1 flex-col">
          <main className="flex-1 p-16">{children}</main>

          <footer className="border-t border-gray-200 py-6 text-center text-sm text-gray-500">
            <p>© {new Date().getFullYear()} Aditya Chandiramani</p>

            <p className="mt-2">
              Built with Next.js, TypeScript & Tailwind CSS
            </p>
          </footer>
        </div>
      </body>
    </html>
  );
}
