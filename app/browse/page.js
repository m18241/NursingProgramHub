'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import SchoolCard from '@/components/SchoolCard'
import SchoolModal from '@/components/SchoolModal'
import Filters from '@/components/Filters'

function BrowseContent() {
  const searchParams = useSearchParams()
  const [schools, setSchools] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedSchool, setSelectedSchool] = useState(null)
  const [filters, setFilters] = useState({
    search: '',
    states: [],
    degrees: [],
    tuitionMin: 0,
    tuitionMax: 100000,
    formats: [],
    publicPrivate: [],
  })

  useEffect(() => {
    const degree = searchParams.get('degree')
    if (degree) {
      setFilters(prev => ({ ...prev, degrees: [degree] }))
    }
  }, [searchParams])

  useEffect(() => {
    fetchSchools()
  }, [filters])

  const fetchSchools = async () => {
    setLoading(true)
    let query = supabase.from('schools').select('*')

    if (filters.search) {
      query = query.or(`name.ilike.%${filters.search}%,city.ilike.%${filters.search}%`)
    }

    if (filters.states.length > 0) {
      query = query.in('state', filters.states)
    }

    if (filters.degrees.length > 0) {
      query = query.contains('degrees_offered', filters.degrees)
    }

    if (filters.formats.length > 0) {
      query = query.contains('formats', filters.formats)
    }

    if (filters.publicPrivate && filters.publicPrivate.length > 0) {
      query = query.in('public_private', filters.publicPrivate)
    }

    query = query.gte('tuition_in_state', filters.tuitionMin)
    query = query.lte('tuition_in_state', filters.tuitionMax)

    const { data, error } = await query

    if (!error) {
      setSchools(data || [])
    }
    setLoading(false)
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Banner */}
      <div className="bg-white border-b border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-3xl font-bold text-gray-900 mb-4">
            Browse Graduate Nursing Programs
          </h1>
          <p className="text-gray-600">
            {schools.length} programs found
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <Filters filters={filters} setFilters={setFilters} />
          </div>

          {/* Results */}
          <div className="lg:w-3/4">
            {/* AdSense Placeholder */}
            <div className="bg-gray-200 rounded-lg h-24 flex items-center justify-center mb-6">
              <span className="text-gray-400 text-sm">Advertisement (728x90)</span>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-white rounded-xl p-6 animate-pulse">
                    <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                  </div>
                ))}
              </div>
            ) : schools.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No programs match your filters.</p>
                <button
                  onClick={() => setFilters({
                    search: '',
                    states: [],
                    degrees: [],
                    tuitionMin: 0,
                    tuitionMax: 100000,
                    formats: [],
                    publicPrivate: [],
                  })}
                  className="text-primary hover:underline mt-2"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {schools.map((school) => (
                  <SchoolCard
                    key={school.id}
                    school={school}
                    onClick={() => setSelectedSchool(school)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* School Detail Modal */}
      {selectedSchool && (
        <SchoolModal
          school={selectedSchool}
          onClose={() => setSelectedSchool(null)}
        />
      )}
    </div>
  )
}

export default function BrowsePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 flex items-center justify-center">Loading...</div>}>
      <BrowseContent />
    </Suspense>
  )
}
