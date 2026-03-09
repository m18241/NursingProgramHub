// seed.js - Run with: node scripts/seed.js
// Make sure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set

const { createClient } = require('@supabase/supabase-js')
const schools = require('./seed-data')

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase environment variables')
  console.log('Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseKey)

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
    formats: school.formats || ['in_person'],
    program_length: school.program_length,
    prerequisites: school.prerequisites,
    min_gpa: school.min_gpa,
    gre_required: school.gre_required,
    acceptance_rate: school.acceptance_rate,
    specializations: school.specializations,
    accreditation: school.accreditation
  }))

  const { data, error } = await supabase
    .from('schools')
    .upsert(schoolsToInsert, { onConflict: 'slug' })
    .select()

  if (error) {
    console.error('Error seeding:', error)
    process.exit(1)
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

seed()
