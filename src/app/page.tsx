'use client'

import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-sky-600 to-indigo-600 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-4">Atlas Dashboard</h1>
          <p className="text-xl mb-8">
            Real-time analytics and insights for merchants, built with Next.js, TailwindCSS, and Chart.js.
          </p>
          <Link
            href="/dashboard"
            className="px-8 py-4 bg-white text-sky-600 font-semibold rounded-lg hover:bg-gray-100 transition"
          >
            Go to Dashboard
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white shadow-lg rounded-xl p-8 hover:shadow-2xl transition">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-semibold mb-2">Real-Time Analytics</h3>
              <p className="text-gray-600">
                Monitor transactions, revenue, and user activity live to make informed business decisions.
              </p>
            </div>
            <div className="bg-white shadow-lg rounded-xl p-8 hover:shadow-2xl transition">
              <div className="text-4xl mb-4">💡</div>
              <h3 className="text-xl font-semibold mb-2">Actionable Insights</h3>
              <p className="text-gray-600">
                Get smart insights and alerts to optimize performance and detect anomalies instantly.
              </p>
            </div>
            <div className="bg-white shadow-lg rounded-xl p-8 hover:shadow-2xl transition">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold mb-2">Fast & Reliable</h3>
              <p className="text-gray-600">
                Built with cutting-edge technologies for speed, stability, and scalability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to take control of your data?</h2>
          <p className="text-gray-700 mb-8">
            Start exploring your analytics with Atlas Dashboard and make smarter business decisions today.
          </p>
          <Link
            href="/dashboard"
            className="px-8 py-4 bg-sky-600 text-white font-semibold rounded-lg hover:bg-sky-500 transition"
          >
            Launch Dashboard
          </Link>
        </div>
      </section>
    </div>
  )
}
