'use client'

import { useState } from 'react'

const US_STATES = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
  'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
  'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
  'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
  'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'
]

const DEGREE_TYPES = ['MSN', 'DNP', 'PhD', 'M.N.', 'MN', 'EdD']
const FORMATS = ['online', 'in_person', 'hybrid']
const ACCREDITATION_TYPES = ['CCNE', 'ACEN']

export default function Filters({ filters, setFilters }) {
  const [searchInput, setSearchInput] = useState(filters.search)

  const handleSearchChange = (e) => {
    setSearchInput(e.target.value)
  }

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter') {
      setFilters({ ...filters, search: searchInput })
    }
  }

  const toggleState = (state) => {
    const newStates = filters.states.includes(state)
      ? filters.states.filter(s => s !== state)
      : [...filters.states, state]
    setFilters({ ...filters, states: newStates })
  }

  const toggleDegree = (degree) => {
    const newDegrees = filters.degrees.includes(degree)
      ? filters.degrees.filter(d => d !== degree)
      : [...filters.degrees, degree]
    setFilters({ ...filters, degrees: newDegrees })
  }

  const toggleFormat = (format) => {
    const newFormats = filters.formats.includes(format)
      ? filters.formats.filter(f => f !== format)
      : [...filters.formats, format]
    setFilters({ ...filters, formats: newFormats })
  }

  const activeFilterCount = 
    filters.states.length + 
    filters.degrees.length + 
    filters.formats.length +
    (filters.search ? 1 : 0) +
    (filters.tuitionMin > 0 ? 1 : 0) +
    (filters.tuitionMax < 100000 ? 1 : 0)

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-24">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading font-semibold text-lg text-gray-900">Filters</h2>
        {activeFilterCount > 0 && (
          <button
            onClick={() => setFilters({
              search: '',
              states: [],
              degrees: [],
              tuitionMin: 0,
              tuitionMax: 100000,
              formats: [],
            })}
            className="text-sm text-primary hover:underline"
          >
            Clear ({activeFilterCount})
          </button>
        )}
      </div>

      {/* Search */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
        <div className="relative">
          <input
            type="text"
            placeholder="School name or city..."
            value={searchInput}
            onChange={handleSearchChange}
            onKeyDown={handleSearchKeyDown}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
          />
          <button
            onClick={() => setFilters({ ...filters, search: searchInput })}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
      </div>

      {/* States */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
        <select
          multiple
          value={filters.states}
          onChange={(e) => {
            const value = Array.from(e.target.selectedOptions, option => option.value)
            setFilters({ ...filters, states: value })
          }}
          className="w-full border border-gray-300 rounded-lg p-2 text-sm h-32"
        >
          {US_STATES.map((state) => (
            <option key={state} value={state}>{state}</option>
          ))}
        </select>
        {filters.states.length > 0 && (
          <p className="text-xs text-gray-500 mt-1">{filters.states.length} selected</p>
        )}
      </div>

      {/* Degree Type */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Degree Type</label>
        <div className="space-y-2">
          {DEGREE_TYPES.map((degree) => (
            <label key={degree} className="flex items-center">
              <input
                type="checkbox"
                checked={filters.degrees.includes(degree)}
                onChange={() => toggleDegree(degree)}
                className="rounded border-gray-300 text-primary focus:ring-primary mr-2"
              />
              <span className="text-sm text-gray-600">{degree}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Tuition Range */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Tuition (In-State)
        </label>
        <div className="flex items-center gap-2">
          <input
            type="number"
            value={filters.tuitionMin}
            onChange={(e) => setFilters({ ...filters, tuitionMin: Number(e.target.value) })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            placeholder="Min"
          />
          <span className="text-gray-400">-</span>
          <input
            type="number"
            value={filters.tuitionMax}
            onChange={(e) => setFilters({ ...filters, tuitionMax: Number(e.target.value) })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            placeholder="Max"
          />
        </div>
      </div>

      {/* Format */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Format</label>
        <div className="space-y-2">
          {FORMATS.map((format) => (
            <label key={format} className="flex items-center">
              <input
                type="checkbox"
                checked={filters.formats.includes(format)}
                onChange={() => toggleFormat(format)}
                className="rounded border-gray-300 text-primary focus:ring-primary mr-2"
              />
              <span className="text-sm text-gray-600 capitalize">{format.replace('_', ' ')}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Public/Private */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Institution Type</label>
        <div className="space-y-2">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={filters.publicPrivate?.includes('public')}
              onChange={(e) => {
                const current = filters.publicPrivate || []
                const newValue = e.target.checked
                  ? [...current, 'public']
                  : current.filter(p => p !== 'public')
                setFilters({ ...filters, publicPrivate: newValue })
              }}
              className="rounded border-gray-300 text-primary focus:ring-primary mr-2"
            />
            <span className="text-sm text-gray-600">Public</span>
          </label>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={filters.publicPrivate?.includes('private')}
              onChange={(e) => {
                const current = filters.publicPrivate || []
                const newValue = e.target.checked
                  ? [...current, 'private']
                  : current.filter(p => p !== 'private')
                setFilters({ ...filters, publicPrivate: newValue })
              }}
              className="rounded border-gray-300 text-primary focus:ring-primary mr-2"
            />
            <span className="text-sm text-gray-600">Private</span>
          </label>
        </div>
      </div>
    </div>
  )
}
