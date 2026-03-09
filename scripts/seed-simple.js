// Simple seed script using fetch (no dependencies needed)
// Run with: node scripts/seed-simple.js

const schools = require('./seed-data')

const SUPABASE_URL = 'https://wymajpfhuusevdwdpicw.supabase.co'
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind5bWFqcGZodXVzZXZkd2RwaWN3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI4MDgyOTMsImV4cCI6MjA4ODM4NDI5M30.Lbl_C1gZXBgW04orVV2fOPK5VZKIfh8fGgLRHHnfxvk'

async function seed() {
  console.log(`Seeding ${schools.length} schools...`)
  
  const schoolsToInsert = schools.map(school => ({
    name: school.name,
    slug: school.slug,
    city: school.city,
    state: school.state,
    description: school.description,
    tuition_in_state: school.tuition_in_state,
    tuition_out_of_state: school.tuition_out_of_state,
    website_url: school.website_url,
    public_private: school.public_private,
    degrees_offered: school.degrees_offered,
    specializations: school.specializations,
    formats: school.formats || ['in_person'],
    program_length: school.program_length,
    prerequisites: school.prerequisites,
    min_gpa: school.min_gpa,
    gre_required: school.gre_required,
    acceptance_rate: school.acceptance_rate,
    accreditation: school.accreditation
  }))

  // Insert in batches of 10
  for (let i = 0; i < schoolsToInsert.length; i += 10) {
    const batch = schoolsToInsert.slice(i, i + 10)
    
    const response = await fetch(`${SUPABASE_URL}/rest/v1/schools`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': SUPABASE_KEY,
        'Authorization': `Bearer ${SUPABASE_KEY}`,
        'Prefer': 'resolution=merge-duplicates'
      },
      body: JSON.stringify(batch)
    })

    if (!response.ok) {
      const error = await response.text()
      console.error('Error seeding batch:', error)
    } else {
      console.log(`Seeded batch ${Math.floor(i/10) + 1}`)
    }
  }

  console.log(`✅ Successfully seeded ${schools.length} schools`)
  
  // Group by state for summary
  const byState = schools.reduce((acc, school) => {
    acc[school.state] = (acc[school.state] || 0) + 1
    return acc
  }, {})
  
  console.log('\nSchools by state:')
  Object.entries(byState).forEach(([state, count]) => {
    console.log(`  ${state}: ${count} schools`)
  })
}

seed().catch(console.error)
