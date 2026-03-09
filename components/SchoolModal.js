'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

export default function SchoolModal({ school, onClose }) {
  const [saved, setSaved] = useState(false)
  const [user, setUser] = useState(null)

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user)
      if (user) {
        checkIfSaved(user.id, school.id)
      }
    })
  }, [school.id])

  const checkIfSaved = async (userId, schoolId) => {
    const { data } = await supabase
      .from('saved_schools')
      .select('*')
      .match({ user_id: userId, school_id: schoolId })
    
    if (data?.length > 0) {
      setSaved(true)
    }
  }

  const handleSave = async () => {
    if (!user) {
      alert('Please sign in to save schools')
      return
    }

    if (saved) {
      await supabase
        .from('saved_schools')
        .delete()
        .match({ user_id: user.id, school_id: school.id })
      setSaved(false)
    } else {
      await supabase
        .from('saved_schools')
        .insert({ user_id: user.id, school_id: school.id })
      setSaved(true)
    }
  }

  const formatTuition = (amount) => {
    if (!amount) return 'N/A'
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose}></div>
      
      <div className="relative bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="p-8">
          <div className="mb-6">
            <h2 className="font-heading text-2xl font-bold text-gray-900 mb-2">
              {school.name}
            </h2>
            <p className="text-gray-600">
              {school.city}, {school.state}
            </p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {school.degrees_offered?.map((degree) => (
              <span
                key={degree}
                className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full"
              >
                {degree}
              </span>
            ))}
            {school.formats?.map((format) => (
              <span
                key={format}
                className="px-3 py-1 bg-secondary/10 text-secondary text-sm font-medium rounded-full capitalize"
              >
                {format.replace('_', ' ')}
              </span>
            ))}
            <span className={`px-3 py-1 text-sm font-medium rounded-full ${
              school.public_private === 'public' 
                ? 'bg-green-100 text-green-700' 
                : 'bg-purple-100 text-purple-700'
            }`}>
              {school.public_private === 'public' ? 'Public' : 'Private'}
            </span>
            {school.gre_required === false && (
              <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full">
                GRE Not Required
              </span>
            )}
          </div>

          {/* Description */}
          {school.description && (
            <div className="mb-6">
              <h3 className="font-heading font-semibold text-gray-900 mb-2">About</h3>
              <p className="text-gray-600">{school.description}</p>
            </div>
          )}

          {/* Tuition */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-sm text-gray-500 mb-1">In-State Tuition</div>
              <div className="text-xl font-bold text-gray-900">
                {formatTuition(school.tuition_in_state)}
              </div>
              <div className="text-xs text-gray-400">per year</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-sm text-gray-500 mb-1">Out-of-State Tuition</div>
              <div className="text-xl font-bold text-gray-900">
                {formatTuition(school.tuition_out_of_state)}
              </div>
              <div className="text-xs text-gray-400">per year</div>
            </div>
          </div>

          {/* Quick Facts Grid */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            {school.program_length && (
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-sm text-gray-500 mb-1">Program Length</div>
                <div className="text-sm font-semibold text-gray-900">{school.program_length}</div>
              </div>
            )}
            {school.min_gpa && (
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-sm text-gray-500 mb-1">Minimum GPA</div>
                <div className="text-sm font-semibold text-gray-900">{school.min_gpa}</div>
              </div>
            )}
            {school.acceptance_rate && (
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-sm text-gray-500 mb-1">Acceptance Rate</div>
                <div className="text-sm font-semibold text-gray-900">{school.acceptance_rate}</div>
              </div>
            )}
            {school.accreditation && (
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-sm text-gray-500 mb-1">Accreditation</div>
                <div className="text-sm font-semibold text-gray-900">{school.accreditation}</div>
              </div>
            )}
          </div>

          {/* Specializations */}
          {school.specializations && school.specializations.length > 0 && (
            <div className="mb-6">
              <h3 className="font-heading font-semibold text-gray-900 mb-2">Specializations</h3>
              <div className="flex flex-wrap gap-2">
                {school.specializations.map((spec, i) => (
                  <span key={i} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                    {spec}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Prerequisites */}
          {school.prerequisites && (
            <div className="mb-6">
              <h3 className="font-heading font-semibold text-gray-900 mb-2">Prerequisites</h3>
              <p className="text-gray-600">{school.prerequisites}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            {school.website_url && (
              <a
                href={school.website_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-primary text-white text-center px-6 py-3 rounded-lg font-semibold hover:bg-accent transition"
              >
                Visit Website
              </a>
            )}
            <button
              onClick={handleSave}
              className={`flex-1 px-6 py-3 rounded-lg font-semibold transition ${
                saved
                  ? 'bg-red-50 text-red-600 border border-red-200'
                  : 'bg-gray-100 text-gray-700 border border-gray-200 hover:border-primary hover:text-primary'
              }`}
            >
              {saved ? 'Remove from Saved' : 'Save to Favorites'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
