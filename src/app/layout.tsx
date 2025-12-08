import './globals.css'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900 font-sans">
        <div className="max-w-6xl mx-auto p-6">
          <header className="flex justify-between items-center mb-8">
            <h1 className="text-2xl font-bold">Atlas Dashboard</h1>
            <nav className="space-x-4">
              <a href="/" className="hover:underline">Home</a>
              <a href="/dashboard" className="hover:underline text-blue-600 font-semibold">Dashboard</a>
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  )
}
