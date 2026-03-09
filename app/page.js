import Link from 'next/link'

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Find Your Perfect
            <span className="text-primary block">Graduate Nursing Program</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
            Search and compare MSN, DNP, PhD and other graduate nursing programs 
            across the United States. Filter by state, tuition, and specialty.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/browse"
              className="bg-primary text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-accent transition shadow-lg hover:shadow-xl"
            >
              Browse All Programs
            </Link>
            <Link
              href="/browse?degree=MSN"
              className="bg-white text-gray-700 border-2 border-gray-200 px-8 py-4 rounded-xl font-semibold text-lg hover:border-primary hover:text-primary transition"
            >
              MSN Programs
            </Link>
          </div>

          {/* Quick Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
            <div>
              <div className="text-3xl font-bold text-primary">200+</div>
              <div className="text-sm text-gray-500">Schools</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary">50+</div>
              <div className="text-sm text-gray-500">States</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary">1000+</div>
              <div className="text-sm text-gray-500">Programs</div>
            </div>
          </div>
        </div>
      </section>

      {/* AdSense Placeholder */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gray-200 rounded-lg h-32 flex items-center justify-center">
            <span className="text-gray-400">Advertisement (728x90)</span>
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-gray-900 mb-8">
            Popular Program Types
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'MSN', desc: 'Master of Science in Nursing', count: '150+' },
              { name: 'DNP', desc: 'Doctor of Nursing Practice', count: '120+' },
              { name: 'PhD', desc: 'PhD in Nursing', count: '80+' },
              { name: 'MN', desc: 'Master of Nursing', count: '45+' },
            ].map((type) => (
              <Link
                key={type.name}
                href={`/browse?degree=${type.name}`}
                className="bg-white p-6 rounded-xl border border-gray-200 hover:border-primary hover:shadow-lg transition group"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-heading font-bold text-xl text-gray-900 group-hover:text-primary">
                    {type.name}
                  </h3>
                  <span className="text-sm text-gray-500">{type.count}</span>
                </div>
                <p className="text-gray-600 text-sm">{type.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-gray-900 mb-12 text-center">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '1', title: 'Search', desc: 'Enter your criteria - state, degree type, tuition range' },
              { step: '2', title: 'Compare', desc: 'View program details, prerequisites, and deadlines' },
              { step: '3', title: 'Save & Apply', desc: 'Save favorites and apply directly through school websites' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">{item.step}</span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-2xl font-bold text-white mb-4">
            Ready to Advance Your Nursing Career?
          </h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Browse hundreds of graduate nursing programs and find the one that fits your goals.
          </p>
          <Link
            href="/browse"
            className="inline-block bg-white text-primary px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition"
          >
            Start Searching
          </Link>
        </div>
      </section>
    </div>
  )
}
