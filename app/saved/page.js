'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import SchoolCard from '@/components/SchoolCard'
import SchoolModal from '@/components/SchoolModal'

export default function SavedPage() {
  const router = useRouter()
  const [schools, setSchools] = useState([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState(null)
  const [selectedSchool, setSelectedSchool] = useState(null)

  useEffect(() => {
    checkUser()
  }, [])

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      router.push('/auth')
      return
    }
    setUser(user)
    fetchSavedSchools(user.id)
  }

  const fetchSavedSchools = async (userId) => {
    setLoading(true)
    const { data: saved } = await supabase
      .from('saved_schools')
      .select('school_id')
      .eq('user_id', userId)

    if (saved?.length > 0) {
      const schoolIds = saved.map(s => s.school_id)
      const { data: schools } = await supabase
        .from('schools')
        .select('*')
        .in('id', schoolIds)
      
      setSchools(schools || [])
    }
    setLoading(false)
  }

  const handleRemove = async (schoolId) => {
    if (!user) return
    
    await supabase
      .from('saved_schools')
      .delete()
      .match({ user_id: user.id, school_id: schoolId })

    setSchools(schools.filter(s => s.id !== schoolId))
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-3xl font-bold text-gray-900 mb-2">
            Saved Schools
          </h1>
          <p className="text-gray-600">
            {schools.length} {schools.length === 1 ? 'program' : 'programs'} saved
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {schools.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h2 className="font-heading text-xl font-semibold text-gray-900 mb-2">
              No saved schools yet
            </h2>
            <p className="text-gray-600 mb-6">
              Browse programs and save your favorites to compare them later.
            </p>
            <a
              href="/browse"
              className="inline-block bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-accent transition"
            >
              Browse Programs
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {schools.map((school) => (
              <div key={school.id} className="relative">
                <SchoolCard
                  school={school}
                  onClick={() => setSelectedSchool(school)}
                />
                <button
                  onClick={() => handleRemove(school.id)}
                  className="absolute top-4 right-4 p-2 bg-white rounded-full shadow text-gray-400 hover:text-red-500"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedSchool && (
        <SchoolModal
          school={selectedSchool}
          onClose={() => setSelectedSchool(null)}
        />
      )}
    </div>
  )
}
