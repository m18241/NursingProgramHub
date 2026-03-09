'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

export default function SchoolCard({ school, onClick }) {
  const [saved, setSaved] = useState(false)
  const [user, setUser] = useState(null)

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user)
    })
  }, [])

  const handleSave = async (e) => {
    e.stopPropagation()
    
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
    <div 
      className="bg-white rounded-xl border border-gray-200 p-6 hover:border-primary hover:shadow-lg transition cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-heading font-bold text-lg text-gray-900 hover:text-primary">
            {school.name}
          </h3>
          <p className="text-gray-500 text-sm">
            {school.city}, {school.state}
          </p>
        </div>
        <button
          onClick={handleSave}
          className={`p-2 rounded-full ${saved ? 'bg-red-50 text-red-500' : 'bg-gray-100 text-gray-400 hover:text-red-500'}`}
        >
          <svg className="w-5 h-5" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>

      {/* Degree tags */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {school.degrees_offered?.map((degree) => (
          <span
            key={degree}
            className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded-full"
          >
            {degree}
          </span>
        ))}
        {school.formats?.map((format) => (
          <span
            key={format}
            className="px-2 py-0.5 bg-secondary/10 text-secondary text-xs font-medium rounded-full capitalize"
          >
            {format.replace('_', ' ')}
          </span>
        ))}
      </div>

      {/* Specializations preview */}
      {school.specializations && school.specializations.length > 0 && (
        <div className="text-xs text-gray-500 mb-3 line-clamp-2">
          {school.specializations.slice(0, 3).join(', ')}
          {school.specializations.length > 3 && ` +${school.specializations.length - 3} more`}
        </div>
      )}

      <div className="flex items-center justify-between text-sm pt-3 border-t border-gray-100">
        <div>
          <span className="text-gray-500">In-state:</span>
          <span className="font-semibold text-gray-900 ml-1">
            {formatTuition(school.tuition_in_state)}
          </span>
        </div>
        {school.min_gpa && (
          <span className="text-xs text-gray-500">
            Min GPA: {school.min_gpa}
          </span>
        )}
      </div>
    </div>
  )
}
