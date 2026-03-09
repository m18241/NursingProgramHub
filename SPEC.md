# NursingGradHub - Specification

## Project Overview
- **Name:** NursingGradHub
- **Type:** Searchable database web app (Chrome extension-ready architecture)
- **Core Functionality:** Search and filter US nursing schools offering graduate programs (MSN, DNP, PhD, etc.) with user accounts to save favorites
- **Target Users:** Nurses seeking graduate education, career changers entering nursing, prospective PhD/DNP students
- **Monetization:** AdSense display ads + lead gen (schools pay for premium listings)

---

## UI/UX Specification

### Layout Structure
- **Header:** Logo, navigation (Home, Browse, Saved, Account), search bar
- **Hero:** Value proposition + quick search form
- **Main Content:** Filter sidebar + school results grid
- **School Card:** Key info (name, location, degrees, tuition range)
- **School Detail Modal:** Full program details, prerequisites, deadlines, contact
- **Footer:** Links, ads placeholder, copyright

### Responsive Breakpoints
- Mobile: < 640px (stacked, collapsible filters)
- Tablet: 640px - 1024px (2-column results)
- Desktop: > 1024px (sidebar filters + 3-column results)

### Visual Design

**Color Palette:**
- Background: `#f8fafc` (clean white-gray)
- Card Background: `#ffffff`
- Primary: `#0ea5e9` (medical blue)
- Secondary: `#10b981` (teal accent for "nursing" feel)
- Text Primary: `#0f172a` (near black)
- Text Secondary: `#64748b` (slate gray)
- Accent/CTA: `#0284c7` (deeper blue)
- Border: `#e2e8f0`

**Typography:**
- Headings: "Plus Jakarta Sans", sans-serif (bold, trustworthy)
- Body: "Inter", sans-serif (clean, readable)
- H1: 2.5rem, H2: 1.75rem, H3: 1.25rem, Body: 1rem

**Spacing:**
- Container max-width: 1280px
- Card padding: 24px
- Section gap: 48px
- Grid gap: 24px

**Visual Effects:**
- Cards: subtle shadow on hover (`box-shadow: 0 4px 20px rgba(0,0,0,0.08)`)
- Buttons: transform scale(1.02) on hover
- Filter tags: rounded pills with active state
- Loading: skeleton placeholders

### Components

**1. Search Bar**
- Large input with search icon
- Autocomplete suggestions (school names)

**2. Filter Sidebar**
- State (multi-select dropdown)
- Degree Type (checkboxes: MSN, DNP, PhD, MN, etc.)
- Tuition Range (slider)
- Public/Private (toggle)
- Online/In-Person/Both (checkboxes)
- Acceptance Rate (slider: competitive, moderate, open)

**3. School Card**
- School name + logo (if available)
- Location (City, State)
- Degree programs offered (tags)
- Tuition range (in-state / out-of-state)
- Quick "Save" heart icon
- "View Details" button

**4. School Detail Modal**
- Full description
- All degree programs with details
- Prerequisites list
- Application deadlines
- Contact info
- Website link
- Save to account button

**5. User Account**
- Simple email/password signup (Supabase Auth)
- Saved schools list
- Email alerts (optional: new programs matching saved filters)

**6. Ad Placements**
- Header banner (728x90)
- Sidebar (300x250)
- Between result rows
- Footer

---

## Functionality Specification

### Core Features

1. **Search**
   - Text search across school name, location, programs
   - Real-time results as you type (debounced)

2. **Filters**
   - Multi-select state filter
   - Degree type checkboxes
   - Tuition range slider ($0 - $100k+)
   - Program format (online, in-person, hybrid)
   - All filters combine with AND logic

3. **Results Display**
   - Pagination (20 per page) or infinite scroll
   - Sort by: Name, Tuition (low-high), State
   - Result count display

4. **School Detail View**
   - Modal or separate page
   - All program offerings
   - Static data (will enhance over time)

5. **User Accounts (Supabase Auth)**
   - Sign up / Login / Logout
   - Save schools to favorites
   - View saved schools list
   - Delete saved schools

6. **Data Management**
   - Seed script loads initial school data
   - Scraper enriches data over time
   - Admin can add/edit schools

### Data Model (Supabase)

**schools table:**
```sql
id: uuid
name: text
slug: text (url-friendly)
state: text
city: text
description: text
tuition_in_state: integer
tuition_out_of_state: integer
website_url: text
public_private: text ('public' | 'private')
degrees_offered: jsonb (array of degree types)
formats: jsonb (['online', 'in_person', 'hybrid'])
prerequisites: text
application_deadline: text
acceptance_rate: text
created_at: timestamptz
updated_at: timestamptz
```

**saved_schools table:**
```sql
id: uuid
user_id: uuid (foreign key to auth.users)
school_id: uuid (foreign key to schools)
created_at: timestamptz
```

### User Flow

1. **Anonymous user:** Browse, search, filter, view details
2. **Sign up:** Email/password or (later) Google auth
3. **Logged in:** Same as above + save schools to favorites
4. **Saved view:** See all saved schools, remove from list

---

## Technical Stack

- **Frontend:** Next.js 14 (App Router), React, Tailwind CSS
- **Backend/DB:** Supabase (PostgreSQL, Auth, Row Level Security)
- **Hosting:** Vercel
- **Ads:** Google AdSense (placeholder slots ready)

---

## Acceptance Criteria

- [ ] Home page loads with search bar and value prop
- [ ] Search returns matching schools by name/location
- [ ] All filters work and combine correctly
- [ ] School cards display key info
- [ ] Detail modal shows full school data
- [ ] User can sign up, log in, log out
- [ ] Logged-in user can save/unsave schools
- [ ] Saved schools page shows user's saved list
- [ ] Responsive on mobile/tablet/desktop
- [ ] Ad slots render in correct positions
- [ ] Database seeded with 50+ schools initially

---

## Phases

### Phase 1 (This Build)
- Core search + filters
- School listings + detail view
- Basic user auth
- Save/favorite schools
- Seed data (50+ schools)

### Phase 2 (Future)
- Enhanced scraper for program details
- Lead generation (schools pay for inquiries)
- Email alerts for new programs
- Compare schools side-by-side
- Program-specific pages (e.g., "Best DNP Programs in California")

---

## Scraping Strategy (Phase 2)

**Target sources:**
- AACN member schools list
- Individual school MSN/DNP program pages
- NurseJournal, NursingSchoolHub (if permitted)
- State board of nursing listings

**Approach:**
- Build scraper for each target
- Run periodically to detect changes
- Store in database, don't re-scrape every request
