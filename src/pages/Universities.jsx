import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  FolderKanban,
  GraduationCap,
  Layers,
  ShieldCheck,
  Sparkles,
  Workflow,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import careerDataAnalyst from '../assets/career-data-analyst.jpg'
import careerDataScientist from '../assets/career-data-scientist.jpg'
import careerMlEngineer from '../assets/career-ml-engineer.jpg'
import heroLearner from '../assets/hero-learner.jpg'

const impactStats = [
  {
    value: '76%',
    label: 'more likely to enroll in degree programs offering micro-credentials',
  },
  {
    value: '88%',
    label: 'of employers say Professional Certificates strengthen applications',
  },
  {
    value: '90%',
    label: 'of students agree certificates help secure a job',
  },
]

const careerAcademyHighlights = [
  {
    title: 'Job-ready Professional Certificates',
    description:
      'Equip students with industry-recognized credentials from leading tech and business organizations.',
    icon: Award,
  },
  {
    title: 'Applied portfolio projects',
    description:
      'Help learners demonstrate real-world capability with capstone deliverables employers can verify.',
    icon: FolderKanban,
  },
  {
    title: 'Explore in-demand roles',
    description:
      'Connect coursework directly to high-growth pathways in AI, data analytics, cloud, and product.',
    icon: Briefcase,
  },
]

const careerTrackPreviews = [
  {
    title: 'Data Analyst',
    image: careerDataAnalyst,
    meta: 'SQL • Spreadsheets • BI',
  },
  {
    title: 'ML Engineer',
    image: careerMlEngineer,
    meta: 'Python • PyTorch • MLOps',
  },
  {
    title: 'Data Scientist',
    image: careerDataScientist,
    meta: 'Statistics • Modeling • NLP',
  },
]

const featureCards = [
  {
    title: 'World-Class Content',
    description:
      'Curate from 7,000+ courses, specializations, and degrees authored by top universities and global industry leaders.',
    icon: BookOpen,
    iconStyle: 'bg-blue-50 text-[#0056D2]',
  },
  {
    title: 'Guided Projects',
    description:
      'Give students hands-on practice inside pre-configured cloud workspaces—no local installation required.',
    icon: Layers,
    iconStyle: 'bg-indigo-50 text-indigo-700',
  },
  {
    title: 'Professional Certificates',
    description:
      'Embed micro-credentials into existing curricula or offer them alongside degrees to boost graduate placement.',
    icon: Award,
    iconStyle: 'bg-emerald-50 text-emerald-700',
  },
  {
    title: 'LMS Integration',
    description:
      'Sync rosters, assignments, and grades effortlessly with Canvas, Blackboard, Moodle, and Brightspace via LTI.',
    icon: Workflow,
    iconStyle: 'bg-amber-50 text-amber-700',
  },
]

const partnerUniversities = [
  { name: 'Northbridge University', mark: 'NB', style: 'bg-[#0056D2] text-white' },
  { name: 'Harbor Business School', mark: 'HB', style: 'bg-emerald-700 text-white' },
  { name: 'StudioCraft Institute', mark: 'SC', style: 'bg-amber-600 text-white' },
  { name: 'Meridian Tech', mark: 'MT', style: 'bg-slate-800 text-white' },
  { name: 'Apex State College', mark: 'AS', style: 'bg-indigo-700 text-white' },
  { name: 'Pacific Polytech', mark: 'PP', style: 'bg-cyan-700 text-white' },
]

const educatorTestimonials = [
  {
    name: 'Dr. Elena Martinez',
    role: 'Dean of Undergraduate Studies, Northbridge University',
    initials: 'EM',
    avatarBg: 'from-[#0056D2] to-indigo-700',
    quote:
      'Integrating LearnNest Professional Certificates into our computer science and business tracks lifted student career confidence and cut faculty prep time for applied labs.',
  },
  {
    name: 'Prof. Rajesh Nair',
    role: 'Director of Career Readiness, Meridian Tech',
    initials: 'RN',
    avatarBg: 'from-teal-600 to-cyan-700',
    quote:
      'Guided Projects gave every cohort immediate hands-on experience with modern analytics tools. Recruiters now point directly to student portfolios during campus interviews.',
  },
]

const institutionTypes = [
  'Public University',
  'Private University',
  'Community College',
  'Technical Institute',
  'Graduate School',
  'Other',
]

const roleOptions = [
  'Provost / Dean',
  'Department Chair',
  'Faculty / Professor',
  'Career Services',
  'IT / LMS Administrator',
  'Program Director',
  'Other',
]

const initialFormState = {
  name: '',
  email: '',
  institutionType: '',
  role: '',
  department: '',
}

export default function Universities() {
  const [formData, setFormData] = useState(initialFormState)
  const [submittedRecord, setSubmittedRecord] = useState(null)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => {
      setToast(null)
    }, 5000)
    return () => window.clearTimeout(timer)
  }, [toast])

  const scrollToContact = () => {
    const target = document.getElementById('contact-universities')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleFieldChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      institutionType: formData.institutionType,
      role: formData.role,
      department: formData.department.trim(),
    }
    setSubmittedRecord(payload)
    setToast({
      title: 'Inquiry received',
      message: `Thanks, ${payload.name}. Our university partnerships team will reach out to ${payload.email}.`,
    })
    setFormData(initialFormState)
  }

  return (
    <div className="overflow-x-clip bg-slate-50 text-slate-900">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-[#001a4d] via-[#002d72] to-[#0056d2] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-24 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-blue-400/15 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          <div className="min-w-0 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-blue-50">
              <GraduationCap className="h-4 w-4 text-cyan-300" />
              LearnNest for Universities
            </span>

            <h1 className="mt-5 font-display text-3xl leading-[1.12] font-extrabold tracking-tight text-white sm:text-4xl lg:text-[48px]">
              Empower employability with online learning for universities
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">
              Equip students across every discipline with in-demand technical and
              business skills, industry-recognized credentials, and hands-on
              projects that translate straight into career readiness.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                id="universities-hero-contact-cta"
                onClick={scrollToContact}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-bold text-[#0056D2] shadow-sm transition hover:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#002d72]"
              >
                Contact Us
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                id="universities-hero-compare-cta"
                onClick={scrollToContact}
                className="inline-flex items-center justify-center rounded-lg border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#002d72]"
              >
                Compare Plans
              </button>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-3 shadow-2xl backdrop-blur-sm">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-900">
                <img
                  src={heroLearner}
                  alt="University students collaborating on online coursework"
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent"
                />
                <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-3 rounded-xl bg-white/95 px-4 py-3 text-slate-900 shadow-lg backdrop-blur-xs">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-wide text-[#0056D2] uppercase">
                      Campus Career Academy
                    </p>
                    <p className="truncate text-sm font-bold text-slate-900">
                      Job-ready pathways for every cohort
                    </p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0056D2] text-white">
                    <Sparkles className="h-4.5 w-4.5" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 3-Stat Impact Strip */}
      <section
        aria-label="Student and employer impact statistics"
        className="border-b border-slate-200 bg-white"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
          <div className="grid grid-cols-1 divide-y divide-slate-200 md:grid-cols-3 md:divide-x md:divide-y-0">
            {impactStats.map((stat) => (
              <div
                key={stat.value}
                className="flex flex-col items-start px-0 py-6 first:pt-0 last:pb-0 md:items-center md:px-8 md:py-2 md:text-center md:first:pl-0 md:last:pr-0"
              >
                <span className="font-display text-4xl font-extrabold tracking-tight text-[#0056D2] sm:text-5xl">
                  {stat.value}
                </span>
                <p className="mt-2 max-w-xs text-sm leading-relaxed font-medium text-slate-600 sm:text-[15px]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Career Academy Section */}
      <section
        id="career-academy"
        className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16"
      >
        <div className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-2xl border border-slate-200 bg-[#eef4fc] p-6 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
          <div className="min-w-0 lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#0056D2] shadow-xs">
              <ShieldCheck className="h-3.5 w-3.5" />
              Career Academy
            </span>
            <h2 className="mt-4 font-display text-2xl leading-tight font-bold tracking-tight text-slate-900 sm:text-3xl">
              Turn classroom learning into career momentum
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Give students a dedicated hub to earn job-ready Professional
              Certificates, build real-world portfolios, and explore in-demand
              roles aligned with local and global hiring needs.
            </p>

            <div className="mt-6 space-y-4">
              {careerAcademyHighlights.map(({ title, description, icon: Icon }) => (
                <div key={title} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0056D2] text-white">
                    <Icon className="h-4.5 w-4.5" strokeWidth={2} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-bold text-slate-900 sm:text-[15px]">
                      {title}
                    </h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-slate-600">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7">
              <Link
                to="/courses"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0056D2] transition hover:text-[#00419E]"
              >
                Explore available programs
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-6">
            {careerTrackPreviews.map((track) => (
              <div
                key={track.title}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="h-32 overflow-hidden bg-slate-100 sm:h-36">
                  <img
                    src={track.image}
                    alt={track.title}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="p-3.5">
                  <p className="font-display text-sm font-bold text-slate-900">
                    {track.title}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-500">
                    {track.meta}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 4 Feature Cards */}
      <section className="mx-auto max-w-[1440px] px-4 py-4 pb-14 sm:px-6 lg:px-8 lg:pb-16">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Everything faculty and students need to succeed
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            Scale flexible digital learning across departments without adding
            administrative overhead.
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featureCards.map(({ title, description, icon: Icon, iconStyle }) => (
            <article
              key={title}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md"
            >
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconStyle}`}
              >
                <Icon className="h-5 w-5" strokeWidth={2} />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Partner Universities Strip */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold tracking-wider text-slate-500 uppercase">
            Trusted by leading universities and colleges worldwide
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {partnerUniversities.map((partner) => (
              <div
                key={partner.name}
                className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-800"
              >
                <span
                  aria-hidden="true"
                  className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${partner.style}`}
                >
                  {partner.mark}
                </span>
                <span>{partner.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Educator Testimonials */}
      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            What educators are saying
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {educatorTestimonials.map((item) => (
            <article
              key={item.name}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.03)] sm:p-7"
            >
              <blockquote className="text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                “{item.quote}”
              </blockquote>

              <div className="mt-6 flex items-center gap-3.5 border-t border-slate-100 pt-5">
                <span
                  aria-hidden="true"
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${item.avatarBg} text-sm font-bold text-white`}
                >
                  {item.initials}
                </span>
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold text-slate-900">
                    {item.name}
                  </p>
                  <p className="text-xs text-slate-500">{item.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 7. Contact Us Institution Form */}
      <section
        id="contact-universities"
        className="scroll-mt-28 border-t border-slate-200 bg-white py-14 lg:py-16"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="min-w-0 lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-[#0056D2]">
              <GraduationCap className="h-3.5 w-3.5" />
              Partner with LearnNest
            </span>
            <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Bring job-ready learning to your campus
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Tell us about your institution and goals. Our university team will
              share tailored plan options, LMS integration details, and a guided
              platform walkthrough.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-600" />
                <span>Flexible licensing for departments, cohorts, or full campus</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-600" />
                <span>Turnkey LMS integration and faculty onboarding support</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-600" />
                <span>Analytics dashboards to track skill mastery and completion</span>
              </li>
            </ul>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-xs sm:p-8">
              <h3 className="font-display text-xl font-bold text-slate-900">
                Contact our universities team
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Complete the form below and we will follow up within one business day.
              </p>

              {submittedRecord && (
                <div
                  role="status"
                  id="universities-contact-confirmation"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">
                      Thank you, {submittedRecord.name}! Your request has been submitted.
                    </p>
                    <p className="mt-1 text-emerald-800">
                      We recorded your inquiry for{' '}
                      <span className="font-medium">{submittedRecord.department}</span>{' '}
                      ({submittedRecord.institutionType}, {submittedRecord.role}) and
                      will respond to{' '}
                      <span className="font-medium">{submittedRecord.email}</span>.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="uni-contact-name"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Name
                    </label>
                    <input
                      id="uni-contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleFieldChange}
                      placeholder="Dr. Jordan Lee"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition outline-none focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="uni-contact-email"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Work Email
                    </label>
                    <input
                      id="uni-contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleFieldChange}
                      placeholder="j.lee@university.edu"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition outline-none focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="uni-contact-institution-type"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Institution Type
                    </label>
                    <select
                      id="uni-contact-institution-type"
                      name="institutionType"
                      required
                      value={formData.institutionType}
                      onChange={handleFieldChange}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition outline-none focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                    >
                      <option value="">Select institution type</option>
                      {institutionTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="uni-contact-role"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Role
                    </label>
                    <select
                      id="uni-contact-role"
                      name="role"
                      required
                      value={formData.role}
                      onChange={handleFieldChange}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition outline-none focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                    >
                      <option value="">Select your role</option>
                      {roleOptions.map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="uni-contact-department"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Department
                  </label>
                  <input
                    id="uni-contact-department"
                    name="department"
                    type="text"
                    required
                    value={formData.department}
                    onChange={handleFieldChange}
                    placeholder="e.g. Computer Science, Business School, Career Services"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition outline-none focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    id="uni-contact-submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0056D2] px-6 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#00419E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0056D2] focus-visible:ring-offset-2 sm:w-auto"
                  >
                    Submit Inquiry
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          id="universities-toast"
          className="fixed right-4 bottom-4 left-4 z-50 flex max-w-md items-start gap-3 rounded-xl border border-emerald-200 bg-slate-900 px-4 py-3.5 text-white shadow-2xl sm:left-auto"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold">{toast.title}</p>
            <p className="mt-0.5 text-xs leading-relaxed text-slate-300">
              {toast.message}
            </p>
          </div>
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setToast(null)}
            className="rounded-md p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  )
}
