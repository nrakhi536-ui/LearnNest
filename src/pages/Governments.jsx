import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Code2,
  Globe,
  Landmark,
  Lock,
  Server,
  ShieldCheck,
  Sparkles,
  Workflow,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import promoPlus from '../assets/promo-plus.jpg'

const stats = [
  {
    value: '5X',
    label: 'skills-based hiring predictive value compared to education alone',
  },
  {
    value: '32%',
    label: 'global digital divide facing citizens without core digital access',
  },
  {
    value: '39%',
    label: 'of worker skills projected to change by 2030',
  },
]

const impactFeatures = [
  {
    title: 'Offer learning in 25+ languages',
    description:
      'Expand equitable access for diverse civil servants and citizens with translated lectures, readings, and assessments in more than 25 languages.',
    icon: Globe,
    iconStyle: 'bg-blue-50 text-[#0056D2]',
  },
  {
    title: 'Integrate into your ecosystem',
    description:
      'Connect seamlessly with existing LMS, LXP, and identity systems using SSO, APIs, and LTI standards for streamlined deployment and reporting.',
    icon: Workflow,
    iconStyle: 'bg-teal-50 text-teal-700',
  },
  {
    title: 'Customize training',
    description:
      'Use AI-powered curation to assemble role-specific learning paths mapped to agency mandates, public policy priorities, and national skill frameworks.',
    icon: Sparkles,
    iconStyle: 'bg-indigo-50 text-indigo-700',
  },
  {
    title: 'Secure practice',
    description:
      'Enable hands-on labs and applied assessments inside isolated, private cloud environments designed for public sector data governance.',
    icon: Lock,
    iconStyle: 'bg-emerald-50 text-emerald-700',
  },
]

const skillTracks = [
  {
    id: 'gov-data-track',
    title: 'Data Skills Track',
    description:
      'Strengthen evidence-based policymaking with practical training in data analysis, visualization, SQL, and statistical forecasting for public agencies.',
    skills: ['Data Analysis', 'SQL & Dashboards', 'Policy Analytics'],
    to: '/courses?category=Data+Science',
    icon: BarChart3,
    accent: 'bg-teal-50 text-teal-700',
  },
  {
    id: 'gov-it-track',
    title: 'IT Skills Track',
    description:
      'Modernize citizen-facing infrastructure with hands-on courses in cloud architecture, cybersecurity fundamentals, Linux, and IT operations.',
    skills: ['Cloud Infrastructure', 'Cybersecurity', 'DevOps & Automation'],
    to: '/courses?category=Cloud+%26+DevOps',
    icon: Server,
    accent: 'bg-blue-50 text-[#0056D2]',
  },
  {
    id: 'gov-software-track',
    title: 'Software & Product Skills Track',
    description:
      'Deliver resilient digital public services with modern software engineering, agile delivery, human-centered design, and product management.',
    skills: ['Software Engineering', 'Agile Delivery', 'Product Management'],
    to: '/courses?category=Web+Development',
    icon: Code2,
    accent: 'bg-indigo-50 text-indigo-700',
  },
]

const partnerBadges = [
  {
    name: 'Civic Digital Corps',
    mark: 'CD',
    badgeClass: 'bg-[#0056D2] text-white',
    tag: 'Digital Services',
  },
  {
    name: 'National Workforce Alliance',
    mark: 'NW',
    badgeClass: 'bg-teal-700 text-white',
    tag: 'Labor & Employment',
  },
  {
    name: 'Metro Innovation Office',
    mark: 'MI',
    badgeClass: 'bg-slate-800 text-white',
    tag: 'Municipal Gov',
  },
  {
    name: 'Global Public Academy',
    mark: 'GP',
    badgeClass: 'bg-indigo-700 text-white',
    tag: 'Civil Service',
  },
  {
    name: 'Regional Skills Commission',
    mark: 'RS',
    badgeClass: 'bg-emerald-700 text-white',
    tag: 'Economic Growth',
  },
  {
    name: 'Ministry of Digital Futures',
    mark: 'MD',
    badgeClass: 'bg-sky-700 text-white',
    tag: 'National Policy',
  },
]

const organizationTypes = [
  'National / Federal Government',
  'State / Provincial Government',
  'Local / Municipal Government',
  'Workforce Development Agency',
  'Defense & Public Safety',
  'Multilateral / NGO',
  'Other',
]

const organizationSizes = [
  '1–49',
  '50–249',
  '250–999',
  '1,000–4,999',
  '5,000–24,999',
  '25,000+',
]

const initialFormState = {
  firstName: '',
  lastName: '',
  workEmail: '',
  organizationType: '',
  jobTitle: '',
  organizationName: '',
  organizationSize: '250–999',
  country: '',
}

export default function Governments() {
  const [formData, setFormData] = useState(initialFormState)
  const [submittedRecord, setSubmittedRecord] = useState(null)
  const [showToast, setShowToast] = useState(false)

  useEffect(() => {
    const previousTitle = document.title
    document.title = 'LearnNest for Governments | Public Sector Learning Platform'
    return () => {
      document.title = previousTitle
    }
  }, [])

  useEffect(() => {
    if (!showToast) return undefined
    const timer = window.setTimeout(() => setShowToast(false), 5000)
    return () => window.clearTimeout(timer)
  }, [showToast])

  const scrollToRequestInfo = () => {
    const el = document.getElementById('request-info')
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
    setSubmittedRecord({
      firstName: formData.firstName.trim(),
      workEmail: formData.workEmail.trim(),
      organizationName: formData.organizationName.trim(),
    })
    setShowToast(true)
    setFormData(initialFormState)
  }

  return (
    <div className="overflow-x-clip bg-white text-slate-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-br from-[#001a4d] via-[#002d72] to-[#0056d2] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-24 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-blue-400/15 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          <div className="min-w-0 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-blue-50">
              <Landmark className="h-4 w-4 text-cyan-300" />
              LearnNest for Governments
            </span>

            <h1 className="mt-5 font-display text-3xl leading-[1.13] font-extrabold tracking-tight text-white sm:text-4xl lg:text-[44px]">
              Accelerate public sector growth with a learning platform for government
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">
              Upskill civil servants and empower citizens at scale with
              job-aligned training, industry-recognized credentials, and
              measurable workforce readiness programs built for public agencies.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                id="gov-hero-learn-more-cta"
                onClick={scrollToRequestInfo}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-bold text-[#0056D2] shadow-sm transition hover:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#002d72]"
              >
                Learn More
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                id="gov-hero-contact-cta"
                onClick={scrollToRequestInfo}
                className="inline-flex items-center justify-center rounded-md border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#002d72]"
              >
                Contact Sales
              </button>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/5 shadow-2xl">
              <img
                src={promoPlus}
                alt="Public sector teams upskilling with LearnNest for Governments"
                className="aspect-[16/11] w-full object-cover"
              />
              <div className="border-t border-white/10 bg-[#001a4d]/85 px-5 py-4 backdrop-blur-xs">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan-400/20 text-cyan-200">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white">
                      Built for national &amp; municipal scale
                    </p>
                    <p className="truncate text-xs text-blue-200">
                      Role-aligned paths, multilingual access, and skills analytics
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Stat Strip */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <div className="grid grid-cols-1 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {stats.map((stat) => (
              <div key={stat.value} className="px-6 py-7 text-center sm:px-8">
                <p className="font-display text-4xl font-extrabold tracking-tight text-[#0056D2] sm:text-[42px]">
                  {stat.value}
                </p>
                <p className="mx-auto mt-2 max-w-[240px] text-sm leading-snug text-slate-600">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Impact Feature Cards */}
      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.14em] text-[#0056D2] uppercase">
              Platform Capabilities
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Built to deliver measurable public sector impact
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Modernize civil service capability and close regional skill gaps
              with secure, localized, and deeply integrated learning infrastructure.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {impactFeatures.map((feature) => {
              const Icon = feature.icon
              return (
                <article
                  key={feature.title}
                  className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
                >
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${feature.iconStyle}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {feature.description}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3 Skills Track Cards */}
      <section className="border-y border-slate-200 bg-slate-50 py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.14em] text-[#0056D2] uppercase">
                Curated Tracks
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Build mission-critical skills across your workforce
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                Accelerate digital transformation with structured role-based
                learning tracks ready for immediate rollout.
              </p>
            </div>
            <Link
              to="/courses"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#0056D2] transition hover:text-[#00419E]"
            >
              Browse full catalog
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {skillTracks.map((track) => {
              const Icon = track.icon
              return (
                <article
                  key={track.id}
                  id={track.id}
                  className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-blue-200 hover:shadow-md"
                >
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${track.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-slate-900">
                    {track.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                    {track.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {track.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <Link
                    to={track.to}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0056D2] transition hover:text-[#00419E]"
                  >
                    Explore track
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Public Sector Partner Badges */}
      <section className="border-b border-slate-200 bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold tracking-[0.14em] text-slate-500 uppercase">
            Trusted by public sector agencies and workforce coalitions
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {partnerBadges.map((partner) => (
              <div
                key={partner.name}
                className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-5 text-center transition hover:border-blue-200 hover:bg-white"
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-lg text-xs font-extrabold tracking-wide ${partner.badgeClass}`}
                >
                  {partner.mark}
                </span>
                <p className="mt-3 text-xs font-bold leading-tight text-slate-900">
                  {partner.name}
                </p>
                <p className="mt-1 text-[11px] text-slate-500">{partner.tag}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Request Info Form Section */}
      <section
        id="request-info"
        className="scroll-mt-24 bg-gradient-to-b from-slate-50 to-white py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-5">
              <p className="text-xs font-bold tracking-[0.14em] text-[#0056D2] uppercase">
                Get Started
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Transform your workforce with LearnNest for Governments
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Connect with our public sector specialists to design a tailored
                upskilling initiative for civil servants, regional agencies, or
                citizen reskilling programs.
              </p>

              <ul className="mt-7 space-y-3.5">
                {[
                  'Dedicated public sector implementation & launch support',
                  'Customizable skill pathways aligned to agency goals',
                  'Real-time participation, mastery, and completion analytics',
                  'Flexible licensing for ministries, states, and municipalities',
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0056D2]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <h3 className="font-display text-xl font-bold text-slate-900">
                  Request Info
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Fill out the form below and our team will follow up shortly.
                </p>

                {submittedRecord && (
                  <div
                    role="status"
                    className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <div className="min-w-0">
                      <p className="font-semibold">
                        Thank you, {submittedRecord.firstName}! Your request has
                        been received.
                      </p>
                      <p className="mt-0.5 text-emerald-800">
                        Our public sector partnerships team will reach out to{' '}
                        <span className="font-medium break-all">
                          {submittedRecord.workEmail}
                        </span>
                        {submittedRecord.organizationName
                          ? ` regarding ${submittedRecord.organizationName}.`
                          : '.'}
                      </p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="gov-first-name"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        First Name *
                      </label>
                      <input
                        id="gov-first-name"
                        name="firstName"
                        type="text"
                        required
                        value={formData.firstName}
                        onChange={handleFieldChange}
                        placeholder="Asha"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="gov-last-name"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        Last Name *
                      </label>
                      <input
                        id="gov-last-name"
                        name="lastName"
                        type="text"
                        required
                        value={formData.lastName}
                        onChange={handleFieldChange}
                        placeholder="Rao"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="gov-work-email"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        Work Email *
                      </label>
                      <input
                        id="gov-work-email"
                        name="workEmail"
                        type="email"
                        required
                        value={formData.workEmail}
                        onChange={handleFieldChange}
                        placeholder="name@agency.gov"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="gov-org-type"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        Organization Type *
                      </label>
                      <select
                        id="gov-org-type"
                        name="organizationType"
                        required
                        value={formData.organizationType}
                        onChange={handleFieldChange}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                      >
                        <option value="" disabled>
                          Select organization type
                        </option>
                        {organizationTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="gov-job-title"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        Job Title *
                      </label>
                      <input
                        id="gov-job-title"
                        name="jobTitle"
                        type="text"
                        required
                        value={formData.jobTitle}
                        onChange={handleFieldChange}
                        placeholder="Director of Workforce Development"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="gov-org-name"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        Organization Name *
                      </label>
                      <input
                        id="gov-org-name"
                        name="organizationName"
                        type="text"
                        required
                        value={formData.organizationName}
                        onChange={handleFieldChange}
                        placeholder="Department of Digital Services"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="gov-org-size"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        Organization Size *
                      </label>
                      <select
                        id="gov-org-size"
                        name="organizationSize"
                        required
                        value={formData.organizationSize}
                        onChange={handleFieldChange}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                      >
                        {organizationSizes.map((size) => (
                          <option key={size} value={size}>
                            {size} learners
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="gov-country"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        Country *
                      </label>
                      <input
                        id="gov-country"
                        name="country"
                        type="text"
                        required
                        value={formData.country}
                        onChange={handleFieldChange}
                        placeholder="India"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    id="gov-request-submit"
                    className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#0056D2] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#00419E] sm:w-auto"
                  >
                    Submit Request
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dismissible Confirmation Toast */}
      {showToast && (
        <div
          role="alert"
          aria-live="polite"
          className="fixed right-4 bottom-4 z-50 flex max-w-sm items-start gap-3 rounded-xl border border-emerald-500/30 bg-slate-900 px-4 py-3.5 text-sm text-white shadow-xl"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
          <div className="min-w-0 flex-1">
            <p className="font-semibold">Request submitted</p>
            <p className="mt-0.5 text-xs text-slate-300">
              Our LearnNest for Governments team will contact you shortly.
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
