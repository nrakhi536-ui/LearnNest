import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  GraduationCap,
  Sparkles,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const COUNTRY_CODES = [
  { code: 'US', dial: '+1', placeholder: 'ex. +1 201-555-0123' },
  { code: 'IN', dial: '+91', placeholder: 'ex. +91 98765 43210' },
  { code: 'GB', dial: '+44', placeholder: 'ex. +44 7700 900077' },
  { code: 'CA', dial: '+1', placeholder: 'ex. +1 416-555-0199' },
  { code: 'AU', dial: '+61', placeholder: 'ex. +61 412 345 678' },
  { code: 'DE', dial: '+49', placeholder: 'ex. +49 1512 3456789' },
  { code: 'SG', dial: '+65', placeholder: 'ex. +65 9123 4567' },
]

const DEGREE_PROGRAMS = [
  {
    id: 'gies-imba',
    university: 'University of Illinois Urbana-Champaign',
    college: 'Gies College of Business',
    title: 'Master of Business Administration (iMBA)',
    level: "Master's Degrees",
    area: 'Business',
    costLabel: '$26,400 USD',
    costTier: '$15k - $30k',
    durationLabel: '24 - 36 months',
    minMonths: 24,
    openContent: true,
    applicationDeadline: 'Accepting applications',
    emblemBg: 'bg-[#13294B]',
    emblemText: 'I',
    emblemAccent: 'text-[#FF5F05]',
    subtitleStyle: 'text-[#13294B]',
  },
  {
    id: 'iitr-ds',
    university: 'Indian Institute of Technology Roorkee',
    college: 'IIT Roorkee',
    title: 'Executive M.Tech in Data Science & AI',
    level: "Master's Degrees",
    area: 'Data Science',
    costLabel: '$8,500 USD',
    costTier: 'Under $15k',
    durationLabel: '18 - 24 months',
    minMonths: 18,
    openContent: true,
    applicationDeadline: 'Next cohort: Aug 2027',
    emblemBg: 'bg-[#0f4c5c]',
    emblemText: 'IITR',
    emblemAccent: 'text-amber-300',
    subtitleStyle: 'text-slate-700',
  },
  {
    id: 'bits-cs',
    university: 'BITS Pilani',
    college: 'Birla Institute of Technology & Science',
    title: 'B.Sc. in Computer Science',
    level: "Bachelor's Degrees",
    area: 'Computer Science',
    costLabel: '$4,200 USD',
    costTier: 'Under $15k',
    durationLabel: '36 months',
    minMonths: 36,
    openContent: false,
    applicationDeadline: 'Open enrollment',
    emblemBg: 'bg-[#283593]',
    emblemText: 'BITS',
    emblemAccent: 'text-[#facc15]',
    subtitleStyle: 'text-indigo-900',
  },
  {
    id: 'jgu-mba',
    university: 'O.P. Jindal Global University',
    college: 'Jindal Global Business School',
    title: 'MBA in Business Analytics & Strategy',
    level: "Master's Degrees",
    area: 'Business',
    costLabel: '$12,900 USD',
    costTier: 'Under $15k',
    durationLabel: '12 - 24 months',
    minMonths: 12,
    openContent: true,
    applicationDeadline: 'Accepting applications',
    emblemBg: 'bg-[#1e3a8a]',
    emblemText: 'JGU',
    emblemAccent: 'text-amber-200',
    subtitleStyle: 'text-[#00255d]',
  },
  {
    id: 'imperial-ml',
    university: 'Imperial College London',
    college: 'Imperial Business & Computing',
    title: 'MSc in Machine Learning and Data Science',
    level: "Master's Degrees",
    area: 'Artificial Intelligence',
    costLabel: '$39,500 USD',
    costTier: 'Over $30k',
    durationLabel: '24 months',
    minMonths: 24,
    openContent: false,
    applicationDeadline: 'Fall 2027 intake',
    emblemBg: 'bg-[#003E74]',
    emblemText: 'ICL',
    emblemAccent: 'text-sky-200',
    subtitleStyle: 'text-[#003E74]',
  },
  {
    id: 'umich-ads',
    university: 'University of Michigan',
    college: 'School of Information',
    title: 'Master of Applied Data Science',
    level: "Master's Degrees",
    area: 'Data Science',
    costLabel: '$34,800 USD',
    costTier: 'Over $30k',
    durationLabel: '12 - 36 months',
    minMonths: 12,
    openContent: true,
    applicationDeadline: 'Rolling admissions',
    emblemBg: 'bg-[#00274C]',
    emblemText: 'M',
    emblemAccent: 'text-[#FFCB05]',
    subtitleStyle: 'text-[#00274C]',
  },
  {
    id: 'london-cs',
    university: 'University of London',
    college: 'Goldsmiths Computing',
    title: 'BSc in Computer Science',
    level: "Bachelor's Degrees",
    area: 'Computer Science',
    costLabel: '$19,600 USD',
    costTier: '$15k - $30k',
    durationLabel: '36 - 72 months',
    minMonths: 36,
    openContent: true,
    applicationDeadline: 'Accepting applications',
    emblemBg: 'bg-[#3b0764]',
    emblemText: 'UoL',
    emblemAccent: 'text-amber-300',
    subtitleStyle: 'text-purple-900',
  },
  {
    id: 'asu-pm-cert',
    university: 'Arizona State University',
    college: 'W. P. Carey School',
    title: 'Graduate Certificate in Cloud & AI Systems',
    level: 'University Certificates',
    area: 'Artificial Intelligence',
    costLabel: '$7,200 USD',
    costTier: 'Under $15k',
    durationLabel: '9 - 12 months',
    minMonths: 9,
    openContent: true,
    applicationDeadline: 'Start anytime',
    emblemBg: 'bg-[#8C1D40]',
    emblemText: 'ASU',
    emblemAccent: 'text-[#FFC627]',
    subtitleStyle: 'text-[#8C1D40]',
  },
]

const FILTER_CONFIG = [
  {
    key: 'level',
    label: 'Degree Level',
    options: ["Bachelor's Degrees", "Master's Degrees", 'University Certificates'],
  },
  {
    key: 'area',
    label: 'Area of Study',
    options: ['Business', 'Computer Science', 'Data Science', 'Artificial Intelligence'],
  },
  {
    key: 'cost',
    label: 'Cost',
    options: ['Under $15k', '$15k - $30k', 'Over $30k'],
  },
  {
    key: 'duration',
    label: 'Minimum Duration',
    options: ['Under 12 months', '12 - 24 months', '24+ months'],
  },
  {
    key: 'openContent',
    label: 'Start with open content',
    options: ['Yes, open content available', 'All programs'],
  },
]

function splitUserName(fullName) {
  const parts = (fullName || '').trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return { firstName: '', lastName: '' }
  if (parts.length === 1) return { firstName: parts[0], lastName: '' }
  return { firstName: parts[0], lastName: parts.slice(1).join(' ') }
}

export default function Degrees() {
  const { user, isAuthenticated } = useAuth()
  const initialNames = useMemo(() => splitUserName(user?.name), [user?.name])

  const [firstNameDraft, setFirstNameDraft] = useState(null)
  const [lastNameDraft, setLastNameDraft] = useState(null)
  const [emailDraft, setEmailDraft] = useState(null)
  const [countryCode, setCountryCode] = useState('US')
  const [phone, setPhone] = useState('')
  const [toastMessage, setToastMessage] = useState(null)

  const firstName =
    firstNameDraft !== null ? firstNameDraft : isAuthenticated ? initialNames.firstName : ''
  const lastName =
    lastNameDraft !== null ? lastNameDraft : isAuthenticated ? initialNames.lastName : ''
  const email =
    emailDraft !== null ? emailDraft : isAuthenticated ? user?.email || '' : ''

  const [openFilter, setOpenFilter] = useState(null)
  const [filters, setFilters] = useState({
    level: '',
    area: '',
    cost: '',
    duration: '',
    openContent: '',
  })
  const filtersRef = useRef(null)

  useEffect(() => {
    const handleOutside = (event) => {
      if (filtersRef.current && !filtersRef.current.contains(event.target)) {
        setOpenFilter(null)
      }
    }
    const handleEsc = (event) => {
      if (event.key === 'Escape') setOpenFilter(null)
    }
    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('keydown', handleEsc)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('keydown', handleEsc)
    }
  }, [])

  useEffect(() => {
    if (!toastMessage) return undefined
    const timer = window.setTimeout(() => setToastMessage(null), 4500)
    return () => window.clearTimeout(timer)
  }, [toastMessage])

  const activeCountry =
    COUNTRY_CODES.find((c) => c.code === countryCode) || COUNTRY_CODES[0]

  const isFormReady =
    firstName.trim().length > 0 &&
    email.trim().length > 0 &&
    phone.trim().length >= 5

  const handleLeadSubmit = (event) => {
    event.preventDefault()
    if (!isFormReady) return
    setToastMessage(
      `Thanks, ${firstName.trim()}! We've matched you with accredited degree advisors and sent details to ${email.trim()}.`
    )
    setPhone('')
  }

  const setFilterValue = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key] === value ? '' : value,
    }))
    setOpenFilter(null)
  }

  const clearAllFilters = () => {
    setFilters({
      level: '',
      area: '',
      cost: '',
      duration: '',
      openContent: '',
    })
  }

  const hasActiveFilters = Object.values(filters).some(Boolean)

  const filteredPrograms = useMemo(() => {
    return DEGREE_PROGRAMS.filter((program) => {
      if (filters.level && program.level !== filters.level) return false
      if (filters.area && program.area !== filters.area) return false
      if (filters.cost && program.costTier !== filters.cost) return false
      if (filters.duration) {
        if (filters.duration === 'Under 12 months' && program.minMonths >= 12) return false
        if (
          filters.duration === '12 - 24 months' &&
          (program.minMonths < 12 || program.minMonths > 24)
        ) {
          return false
        }
        if (filters.duration === '24+ months' && program.minMonths < 24) return false
      }
      if (filters.openContent === 'Yes, open content available' && !program.openContent) {
        return false
      }
      return true
    })
  }, [filters])

  return (
    <div className="min-h-screen bg-white">
      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          id="degrees-toast"
          className="fixed right-5 bottom-5 z-50 flex max-w-md items-start gap-3 rounded-xl border border-emerald-200 bg-white px-4 py-3.5 text-sm text-slate-800 shadow-2xl"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <p className="leading-snug">{toastMessage}</p>
          <button
            type="button"
            aria-label="Close notification"
            onClick={() => setToastMessage(null)}
            className="ml-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Dark Navy Hero Section */}
      <section className="bg-[#00255d] text-white">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7">
            <h1 className="max-w-2xl font-display text-3xl leading-[1.12] font-bold tracking-tight text-white sm:text-5xl">
              Online degrees from accredited universities
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-blue-100 sm:text-lg">
              Explore online degree programs from top universities. Compare bachelor&apos;s and
              master&apos;s degrees, learn how transfer credits and admissions work, and start with
              online degree courses you can take from anywhere.
            </p>
          </div>

          {/* Right Lead Matching Card */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleLeadSubmit}
              id="degrees-lead-form"
              className="rounded-2xl bg-white p-6 text-slate-900 shadow-xl sm:p-7"
            >
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                Get matched with degree programs
              </h2>
              <p className="mt-1.5 text-xs text-slate-600 sm:text-[13px]">
                Takes less than a minute. No commitment required.
              </p>

              {/* Progress bar */}
              <div className="mt-4 flex gap-1.5" aria-hidden="true">
                <div className="h-1 flex-1 rounded-full bg-[#0056D2]" />
                <div className="h-1 flex-1 rounded-full bg-slate-200" />
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  id="degree-first-name"
                  value={firstName}
                  onChange={(e) => setFirstNameDraft(e.target.value)}
                  placeholder="First name"
                  aria-label="First name"
                  required
                  className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 transition outline-none focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                />
                <input
                  type="text"
                  id="degree-last-name"
                  value={lastName}
                  onChange={(e) => setLastNameDraft(e.target.value)}
                  placeholder="Last name"
                  aria-label="Last name"
                  className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 transition outline-none focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                />
              </div>

              <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  id="degree-email"
                  value={email}
                  onChange={(e) => setEmailDraft(e.target.value)}
                  placeholder="Email address"
                  aria-label="Email address"
                  required
                  className="h-11 min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 transition outline-none focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                />
                <div className="flex gap-2">
                  <select
                    id="degree-country-code"
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    aria-label="Country code"
                    className="h-11 rounded-lg border border-slate-300 bg-white px-2.5 text-sm font-medium text-slate-800 transition outline-none focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                  >
                    {COUNTRY_CODES.map((country) => (
                      <option key={country.code} value={country.code}>
                        {country.code}
                      </option>
                    ))}
                  </select>
                  <input
                    type="tel"
                    id="degree-phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={activeCountry.placeholder}
                    aria-label="Phone number"
                    className="h-11 w-full min-w-[140px] rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition outline-none focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100 sm:w-[155px]"
                  />
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  id="degree-continue-btn"
                  disabled={!isFormReady}
                  className={`inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold transition ${
                    isFormReady
                      ? 'cursor-pointer bg-[#0056D2] text-white shadow-sm hover:bg-[#00419E]'
                      : 'cursor-not-allowed bg-[#b4becd] text-white/95'
                  }`}
                >
                  Continue
                  <ArrowRight className="h-4 w-4" />
                </button>
                <p className="text-[11px] leading-snug text-slate-500">
                  By sharing my phone number, I consent to receiving calls or texts from LearnNest
                  about educational opportunities.
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Filter Bar & University Program Grid */}
      <section className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
          Find an online degree program that fits your goals
        </h2>

        {/* Filter Dropdown Pills */}
        <div ref={filtersRef} className="mt-5 flex flex-wrap items-center gap-2.5">
          {FILTER_CONFIG.map((filter) => {
            const isOpen = openFilter === filter.key
            const selectedValue = filters[filter.key]
            return (
              <div key={filter.key} className="relative">
                <button
                  type="button"
                  id={`degree-filter-${filter.key}`}
                  aria-expanded={isOpen}
                  aria-haspopup="listbox"
                  onClick={() => setOpenFilter((prev) => (prev === filter.key ? null : filter.key))}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition ${
                    selectedValue
                      ? 'border-[#0056D2] bg-[#eef4fc] text-[#0056D2]'
                      : 'border-slate-300 bg-white text-slate-800 hover:border-slate-400 hover:bg-slate-50'
                  }`}
                >
                  <span>{selectedValue || filter.label}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {isOpen && (
                  <div
                    role="listbox"
                    aria-label={filter.label}
                    className="absolute top-full left-0 z-30 mt-2 min-w-[210px] rounded-xl border border-slate-200 bg-white py-1.5 shadow-xl"
                  >
                    {filter.options.map((option) => {
                      const isSelected = selectedValue === option
                      return (
                        <button
                          key={option}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onClick={() => setFilterValue(filter.key, option)}
                          className={`flex w-full items-center justify-between px-4 py-2 text-left text-sm transition ${
                            isSelected
                              ? 'bg-[#eef4fc] font-semibold text-[#0056D2]'
                              : 'text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <span>{option}</span>
                          {isSelected && <CheckCircle2 className="h-4 w-4 text-[#0056D2]" />}
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearAllFilters}
              className="ml-1 text-sm font-medium text-[#0056D2] transition hover:text-[#00419E] hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Programs Grid */}
        {filteredPrograms.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-14 text-center">
            <GraduationCap className="mx-auto h-10 w-10 text-slate-400" />
            <h3 className="mt-3 text-lg font-semibold text-slate-900">
              No matching degree programs
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Try adjusting or clearing your filters to explore all accredited programs.
            </p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="mt-5 inline-flex items-center rounded-lg bg-[#0056D2] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#00419E]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredPrograms.map((program) => (
              <article
                key={program.id}
                id={`degree-card-${program.id}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lg"
              >
                {/* University Brand Header */}
                <div className="flex h-36 flex-col items-center justify-center border-b border-slate-100 bg-slate-50/50 px-5 text-center">
                  <div
                    className={`flex h-14 min-w-[56px] items-center justify-center rounded-xl px-3 font-serif text-lg font-extrabold tracking-tight shadow-sm ${program.emblemBg} ${program.emblemAccent}`}
                  >
                    {program.emblemText}
                  </div>
                  <p className={`mt-3 line-clamp-2 text-xs font-bold ${program.subtitleStyle}`}>
                    {program.college}
                  </p>
                </div>

                {/* Program Details */}
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-[11px] font-semibold tracking-wide text-[#0056D2] uppercase">
                    {program.level.replace(' Degrees', '')}
                  </span>

                  <h3 className="mt-1.5 font-display text-[17px] leading-snug font-bold text-slate-900 group-hover:text-[#0056D2]">
                    {program.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">{program.university}</p>

                  <div className="mt-4 space-y-1.5 text-xs text-slate-600">
                    <p className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      <span>{program.durationLabel}</span>
                    </p>
                    <p className="font-semibold text-slate-800">{program.costLabel}</p>
                    {program.openContent && (
                      <p className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-[#0056D2]">
                        <Sparkles className="h-3 w-3" />
                        Open content available
                      </p>
                    )}
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-2 pt-5">
                    <span className="text-[11px] text-slate-500">
                      {program.applicationDeadline}
                    </span>
                    <Link
                      to="/courses"
                      className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#0056D2] transition hover:text-[#00419E]"
                    >
                      Learn more
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
