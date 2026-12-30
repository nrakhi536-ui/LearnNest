import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Cpu,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import promoBusiness from '../assets/promo-business.jpg'
import CourseCard from '../components/CourseCard'
import courses from '../data/courses.json'

const heroBullets = [
  'In-demand skills across AI, data, cloud, and leadership',
  'Tailored paths aligned to your team roles and goals',
  'AI-powered tools for guided practice and measurable impact',
]

const stats = [
  {
    value: '25%',
    label: 'increased employee productivity',
  },
  {
    value: '+38%',
    label: 'higher employee retention',
  },
  {
    value: '97%',
    label: 'engagement in non-mandatory training',
  },
]

const skillTracks = [
  {
    id: 'data-track',
    title: 'Data Skills Track',
    description:
      'Equip analysts, managers, and business teams to turn raw data into reliable forecasts, KPI dashboards, and smarter decisions.',
    skills: ['SQL & Excel', 'Data Visualization', 'Business Intelligence'],
    to: '/courses?category=Data+Science',
    icon: BarChart3,
    accent: 'bg-teal-50 text-teal-700',
  },
  {
    id: 'it-track',
    title: 'IT Skills Track',
    description:
      'Modernize engineering and operations with hands-on training in cloud architecture, CI/CD pipelines, Linux, and Python automation.',
    skills: ['Cloud & DevOps', 'Python Automation', 'Full-Stack APIs'],
    to: '/courses?category=Cloud+%26+DevOps',
    icon: ShieldCheck,
    accent: 'bg-blue-50 text-[#0056D2]',
  },
  {
    id: 'genai-track',
    title: 'GenAI Skills Track',
    description:
      'Build practical AI literacy and engineering fluency across your workforce, from prompt workflows to production LLM agents.',
    skills: ['Prompt Engineering', 'AI Agents & RAG', 'Responsible AI'],
    to: '/courses?category=AI+%26+Machine+Learning',
    icon: Cpu,
    accent: 'bg-indigo-50 text-indigo-700',
  },
]

const catalogFilters = [
  {
    id: 'Data Analysis',
    label: 'Data Analysis',
    match: (course) =>
      course.trendingGroup === 'data_analytics' ||
      course.category === 'Data Science',
  },
  {
    id: 'Generative AI',
    label: 'Generative AI',
    match: (course) =>
      ['course-genai-eng', 'course-ai-agents', 'course-genai-pm'].includes(
        course.id,
      ),
  },
  {
    id: 'Machine Learning',
    label: 'Machine Learning',
    match: (course) => course.category === 'AI & Machine Learning',
  },
  {
    id: 'Python Programming',
    label: 'Python Programming',
    match: (course) =>
      course.trendingGroup === 'python' ||
      course.skills?.some((skill) => skill.toLowerCase().includes('python')),
  },
  {
    id: 'Project Management',
    label: 'Project Management',
    match: (course) =>
      course.trendingGroup === 'project_management' ||
      course.id === 'course-product-management',
  },
]

const partnerBadges = [
  {
    name: 'Northbridge University',
    short: 'NORTHBRIDGE',
    style: 'font-serif text-sm font-bold tracking-[0.14em] text-slate-800',
  },
  {
    name: 'Helios AI Lab',
    short: 'Helios AI',
    style: 'font-display text-base font-bold tracking-tight text-indigo-700',
  },
  {
    name: 'Meridian Tech',
    short: 'MERIDIAN',
    style: 'text-sm font-extrabold tracking-[0.16em] text-cyan-800',
  },
  {
    name: 'StudioCraft Institute',
    short: 'StudioCraft',
    style: 'text-base font-bold tracking-tight text-sky-700',
  },
  {
    name: 'Harbor Business School',
    short: 'Harbor',
    style: 'font-serif text-lg font-bold text-amber-800',
  },
  {
    name: 'Apex Education',
    short: 'APEX EDU',
    style: 'text-xs font-extrabold tracking-[0.18em] text-emerald-800',
  },
]

const initialFormState = {
  firstName: '',
  lastName: '',
  workEmail: '',
  company: '',
  jobTitle: '',
  companySize: '50-249',
  message: '',
}

export default function Business() {
  const [activeFilter, setActiveFilter] = useState(catalogFilters[0].id)
  const [formData, setFormData] = useState(initialFormState)
  const [submitted, setSubmitted] = useState(false)
  const [showToast, setShowToast] = useState(false)

  useEffect(() => {
    const previousTitle = document.title
    document.title = 'LearnNest for Business | Enterprise Learning Platform'
    return () => {
      document.title = previousTitle
    }
  }, [])

  useEffect(() => {
    if (!showToast) return undefined
    const timer = window.setTimeout(() => setShowToast(false), 5000)
    return () => window.clearTimeout(timer)
  }, [showToast])

  const filteredCourses = useMemo(() => {
    const current = catalogFilters.find((item) => item.id === activeFilter)
    if (!current) return courses.slice(0, 4)
    return courses.filter(current.match).slice(0, 4)
  }, [activeFilter])

  const scrollToContact = (presetSize) => {
    if (presetSize) {
      setFormData((prev) => ({ ...prev, companySize: presetSize }))
    }
    const el = document.getElementById('contact-sales')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleFieldChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    setShowToast(true)
    setFormData(initialFormState)
  }

  return (
    <div className="overflow-x-clip bg-white">
      {/* Hero Section */}
      <section className="border-b border-slate-100 bg-gradient-to-b from-[#eef4fc] via-white to-white">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          <div className="min-w-0 lg:col-span-6">
            <p className="text-xs font-bold tracking-[0.14em] text-[#0056D2] uppercase">
              LearnNest for Business
            </p>
            <h1 className="mt-3 font-display text-3xl leading-[1.15] font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[44px]">
              The expert-powered learning platform that drives business growth
            </h1>
            <ul className="mt-6 space-y-3">
              {heroBullets.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-slate-700 sm:text-base"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0056D2]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                id="business-hero-contact-cta"
                onClick={() => scrollToContact()}
                className="inline-flex items-center justify-center rounded-md bg-[#0056D2] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#00419E]"
              >
                Contact Sales
              </button>
              <button
                type="button"
                id="business-hero-teams-cta"
                onClick={() => scrollToContact('5-49')}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[#0056D2] bg-white px-6 py-3 text-sm font-semibold text-[#0056D2] transition hover:bg-brand-50"
              >
                <Users className="h-4 w-4" />
                Get LearnNest for Teams
              </button>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-lg">
              <img
                src={promoBusiness}
                alt="Enterprise teams collaborating on LearnNest for Business"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3-Stat Strip */}
      <section aria-label="Business impact metrics" className="bg-[#002766] text-white">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 divide-y divide-white/15 px-4 py-10 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center px-4 py-5 text-center sm:py-2"
            >
              <span className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                {stat.value}
              </span>
              <span className="mt-2 max-w-[220px] text-sm font-medium text-blue-100">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3 Skills Track Cards */}
      <section className="bg-slate-50 py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Role-based skills tracks built for modern teams
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              Accelerate capability building with structured learning tracks
              curated by industry leaders and top universities.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {skillTracks.map((track) => {
              const Icon = track.icon
              return (
                <Link
                  key={track.id}
                  id={`business-${track.id}`}
                  to={track.to}
                  className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md"
                >
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${track.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-slate-900 transition group-hover:text-[#0056D2]">
                    {track.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {track.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {track.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-[#0056D2]">
                    Explore track
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Catalog Preview */}
      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Explore courses your teams need most
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Filter high-impact programs across analytics, AI, engineering,
                and project delivery.
              </p>
            </div>
            <Link
              to="/courses"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#0056D2] hover:underline"
            >
              View full catalog
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div
            role="tablist"
            aria-label="Filter catalog preview by skill"
            className="mt-6 flex flex-wrap gap-2.5"
          >
            {catalogFilters.map((filter) => {
              const isSelected = activeFilter === filter.id
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  id={`business-filter-${filter.id.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    isSelected
                      ? 'bg-[#0056D2] text-white shadow-sm'
                      : 'border border-slate-300 bg-white text-slate-700 hover:border-[#0056D2] hover:text-[#0056D2]'
                  }`}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* Trusted-by Partner Badges */}
      <section className="border-y border-slate-200 bg-slate-50 py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-semibold text-slate-600">
            Trusted by leading universities, labs, and global enterprises
          </p>
          <div className="mt-7 grid grid-cols-2 items-center gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {partnerBadges.map((partner) => (
              <div
                key={partner.name}
                title={partner.name}
                className="flex h-16 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 shadow-xs"
              >
                <span className={partner.style}>{partner.short}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Sales Form */}
      <section
        id="contact-sales"
        className="scroll-mt-28 bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:gap-12 lg:px-8">
          <div className="min-w-0 lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.14em] text-[#0056D2] uppercase">
              Talk to our team
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Transform your workforce with LearnNest for Business
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Get a customized walkthrough of enterprise licensing, skills
              assessments, and team analytics tailored to your organization.
            </p>

            <ul className="mt-6 space-y-3.5 text-sm text-slate-700">
              <li className="flex items-start gap-3">
                <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#0056D2]" />
                <span>Custom skill-path mapping for your priority roles</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0056D2]" />
                <span>Flexible plans for teams of 5 to 50,000+ learners</span>
              </li>
              <li className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0056D2]" />
                <span>Dedicated onboarding support and executive reporting</span>
              </li>
            </ul>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 shadow-sm sm:p-8">
              {submitted && (
                <div
                  role="status"
                  id="business-form-confirmation"
                  className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <div>
                    <p className="font-semibold">
                      Thanks for reaching out to LearnNest for Business!
                    </p>
                    <p className="mt-0.5 text-emerald-800">
                      Our team has received your inquiry and will follow up
                      shortly.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="business-first-name"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      First Name *
                    </label>
                    <input
                      id="business-first-name"
                      name="firstName"
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={handleFieldChange}
                      placeholder="Jordan"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="business-last-name"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Last Name *
                    </label>
                    <input
                      id="business-last-name"
                      name="lastName"
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={handleFieldChange}
                      placeholder="Lee"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="business-work-email"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Work Email *
                    </label>
                    <input
                      id="business-work-email"
                      name="workEmail"
                      type="email"
                      required
                      value={formData.workEmail}
                      onChange={handleFieldChange}
                      placeholder="jordan@company.com"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="business-company"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Company Name *
                    </label>
                    <input
                      id="business-company"
                      name="company"
                      type="text"
                      required
                      value={formData.company}
                      onChange={handleFieldChange}
                      placeholder="Acme Corp"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="business-job-title"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Job Title
                    </label>
                    <input
                      id="business-job-title"
                      name="jobTitle"
                      type="text"
                      value={formData.jobTitle}
                      onChange={handleFieldChange}
                      placeholder="VP of Learning"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="business-company-size"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Company Size
                    </label>
                    <select
                      id="business-company-size"
                      name="companySize"
                      value={formData.companySize}
                      onChange={handleFieldChange}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                    >
                      <option value="5-49">5–49 employees</option>
                      <option value="50-249">50–249 employees</option>
                      <option value="250-999">250–999 employees</option>
                      <option value="1000+">1,000+ employees</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="business-message"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    What skills are you looking to build?
                  </label>
                  <textarea
                    id="business-message"
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleFieldChange}
                    placeholder="Tell us about your team's upskilling priorities..."
                    className="w-full resize-none rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                  />
                </div>

                <button
                  type="submit"
                  id="business-contact-submit"
                  className="w-full rounded-md bg-[#0056D2] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#00419E] sm:w-auto"
                >
                  Submit Request
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Confirmation Toast */}
      {showToast && (
        <div
          role="alert"
          aria-live="polite"
          className="fixed right-4 bottom-4 z-50 flex max-w-sm items-start gap-3 rounded-xl border border-emerald-200 bg-slate-900 px-4 py-3.5 text-sm text-white shadow-xl"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
          <div className="min-w-0 flex-1">
            <p className="font-semibold">Request submitted</p>
            <p className="mt-0.5 text-xs text-slate-300">
              A LearnNest specialist will contact you soon.
            </p>
          </div>
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setShowToast(false)}
            className="rounded-md p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  )
}
