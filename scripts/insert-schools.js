const schools = [
  {
    name: 'University of Washington School of Nursing',
    slug: 'university-of-washington',
    city: 'Seattle',
    state: 'WA',
    description: 'Top-ranked nursing school in the Pacific Northwest.',
    tuition_in_state: 18693,
    tuition_out_of_state: 33147,
    website_url: 'https://nursing.uw.edu',
    public_private: 'public',
    degrees_offered: ['DNP', 'PhD'],
    specializations: ['Family Nurse Practitioner', 'Psychiatric Mental Health NP'],
    formats: ['in_person'],
    program_length: '3-4 years',
    prerequisites: 'BSN, RN license, statistics course',
    min_gpa: '3.0',
    gre_required: false,
    acceptance_rate: '30%',
    accreditation: 'CCNE'
  },
  {
    name: 'Washington State University College of Nursing',
    slug: 'washington-state-university',
    city: 'Spokane',
    state: 'WA',
    description: 'Leading nursing school with multiple campus locations.',
    tuition_in_state: 887,
    tuition_out_of_state: 1661,
    website_url: 'https://nursing.wsu.edu',
    public_private: 'public',
    degrees_offered: ['PhD', 'DNP', 'MN'],
    specializations: ['Family Nurse Practitioner', 'Nurse Educator'],
    formats: ['in_person', 'online'],
    program_length: '2-4 years',
    prerequisites: 'BSN, RN license, minimum GPA 3.0',
    min_gpa: '3.0',
    gre_required: false,
    acceptance_rate: '35%',
    accreditation: 'CCNE'
  },
  {
    name: 'Seattle University College of Nursing',
    slug: 'seattle-university',
    city: 'Seattle',
    state: 'WA',
    description: 'Jesuit nursing education with emphasis on social justice.',
    tuition_in_state: 33600,
    tuition_out_of_state: 33600,
    website_url: 'https://www.seattleu.edu/nursing',
    public_private: 'private',
    degrees_offered: ['MSN', 'DNP'],
    specializations: ['Family Nurse Practitioner', 'Adult-Gerontology NP'],
    formats: ['in_person'],
    program_length: '2-3 years',
    prerequisites: 'BSN, RN license',
    min_gpa: '3.0',
    gre_required: false,
    acceptance_rate: '45%',
    accreditation: 'CCNE'
  },
  {
    name: 'Pacific Lutheran University School of Nursing',
    slug: 'pacific-lutheran-university',
    city: 'Tacoma',
    state: 'WA',
    description: 'Lutheran-affiliated nursing programs with clinical focus.',
    tuition_in_state: 31500,
    tuition_out_of_state: 31500,
    website_url: 'https://www.plu.edu/nursing',
    public_private: 'private',
    degrees_offered: ['MSN', 'DNP'],
    specializations: ['Family Nurse Practitioner'],
    formats: ['in_person'],
    program_length: '2-3 years',
    prerequisites: 'BSN, RN license',
    min_gpa: '3.0',
    gre_required: false,
    acceptance_rate: '50%',
    accreditation: 'CCNE'
  },
  {
    name: 'Washington State University Vancouver',
    slug: 'wsu-vancouver',
    city: 'Vancouver',
    state: 'WA',
    description: 'WSU branch campus nursing programs in southwest Washington.',
    tuition_in_state: 887,
    tuition_out_of_state: 1661,
    website_url: 'https://nursing.wsu.edu',
    public_private: 'public',
    degrees_offered: ['MSN', 'DNP'],
    specializations: ['Family Nurse Practitioner'],
    formats: ['hybrid'],
    program_length: '3 years',
    prerequisites: 'BSN, RN license',
    min_gpa: '3.0',
    gre_required: false,
    acceptance_rate: '40%',
    accreditation: 'CCNE'
  }
];

const SUPABASE_URL = 'https://wymajpfhuusevdwdpicw.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind5bWFqcGZodXVzZXZkd2RwaWN3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI4MDgyOTMsImV4cCI6MjA4ODM4NDI5M30.Lbl_C1gZXBgW04orVV2fOPK5VZKIfh8fGgLRHHnfxvk';

async function insertSchools() {
  for (const school of schools) {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/schools`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': SUPABASE_KEY,
        'Authorization': `Bearer ${SUPABASE_KEY}`,
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify(school)
    });
    console.log(`${school.name}: ${response.status}`);
  }
}

insertSchools();
