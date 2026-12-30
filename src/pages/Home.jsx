import {
  ArrowRight,
  Award,
  BarChart3,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code2,
  Cpu,
  Flag,
  FlaskConical,
  Globe,
  GraduationCap,
  LayoutGrid,
  Monitor,
  Palette,
  PenTool,
  Rocket,
  ShieldPlus,
  Sparkles,
  Star,
  TrendingUp,
  Users,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import heroLearner from '../assets/hero-learner.jpg'
import courses from '../data/courses.json'

const partnerMarks = [
  { name: 'LearnNest', style: 'font-display font-extrabold tracking-tight text-[#0056D2]' },
  { name: 'NB', style: 'inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0056D2] text-xs font-bold text-white' },
  { name: 'NORTH', style: 'font-serif text-sm font-bold tracking-widest text-slate-800' },
  { name: 'StudioCraft', style: 'text-xs font-bold tracking-wide text-sky-700' },
  { name: 'Helios AI', style: 'text-xs font-semibold text-indigo-700' },
  { name: 'Harbor', style: 'font-serif text-xs font-bold text-amber-700' },
  { name: 'Meridian', style: 'text-xs font-bold tracking-tight text-cyan-700' },
  { name: 'APEX EDU', style: 'text-[11px] font-extrabold tracking-wider text-emerald-700' },
  { name: 'CP', style: 'inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0056D2] text-xs font-bold text-[#0056D2]' },
]

const totalSlides = 3
const desktopOffsets = [0, 26, 42]

const accentGradients = {
  blue: 'from-blue-600 to-blue-800',
  teal: 'from-teal-600 to-cyan-800',
  amber: 'from-amber-500 to-orange-700',
  indigo: 'from-indigo-600 to-slate-900',
  slate: 'from-slate-700 to-slate-950',
  emerald: 'from-emerald-600 to-teal-800',
}

const providerBadgeStyles = {
  'LearnNest Academy': 'bg-[#0056D2] text-white',
  'Northbridge University': 'bg-teal-700 text-white',
  'StudioCraft Institute': 'bg-amber-600 text-white',
  'Helios AI Lab': 'bg-indigo-600 text-white',
  'Meridian Tech': 'bg-slate-800 text-white',
  'Harbor Business School': 'bg-emerald-700 text-white',
}

const categoryIcons = {
  'Web Development': Code2,
  'Data Science': BarChart3,
  Design: Palette,
  'AI & Machine Learning': Cpu,
  'Cloud & DevOps': Cloud,
  Business: Briefcase,
}

const popularColumns = [
  {
    id: 'popular',
    title: 'Most popular',
    to: '/courses',
    items: courses.filter((course) => course.homeSection === 'popular').slice(0, 3),
  },
  {
    id: 'new',
    title: 'New releases',
    to: '/courses',
    items: courses.filter((course) => course.homeSection === 'new').slice(0, 3),
  },
  {
    id: 'trending_ai',
    title: 'Trending AI courses',
    to: '/courses?category=AI+%26+Machine+Learning',
    items: courses.filter((course) => course.homeSection === 'trending_ai').slice(0, 3),
  },
]

const partnerPills = [
  {
    name: 'Google',
    badge: (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 via-red-500 to-amber-400 text-[11px] font-extrabold text-white">
        G
      </span>
    ),
  },
  {
    name: 'IBM',
    badge: (
      <span className="text-[11px] font-black tracking-tighter text-[#054ADA]">IBM</span>
    ),
  },
  {
    name: 'Microsoft',
    badge: (
      <span className="grid h-4 w-4 grid-cols-2 gap-[1.5px]">
        <span className="bg-[#f25022]" />
        <span className="bg-[#7fba00]" />
        <span className="bg-[#00a4ef]" />
        <span className="bg-[#ffb900]" />
      </span>
    ),
  },
  {
    name: 'University of Illinois',
    badge: (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#13294B] text-[10px] font-extrabold text-[#FF5F05]">
        I
      </span>
    ),
  },
  {
    name: 'OpenAI',
    badge: (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border-2 border-slate-900 text-[10px] font-bold text-slate-900">
        O
      </span>
    ),
  },
  {
    name: 'Anthropic',
    badge: (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#d97757]/15 text-[11px] font-extrabold text-slate-900">
        A
      </span>
    ),
  },
  {
    name: 'DeepLearning.AI',
    badge: (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
        D
      </span>
    ),
  },
  {
    name: 'Stanford Online',
    badge: (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#8C1515] text-[10px] font-serif font-bold text-white">
        S
      </span>
    ),
  },
  {
    name: 'University of Pennsylvania',
    badge: (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#011F5B] text-[10px] font-serif font-bold text-white">
        P
      </span>
    ),
  },
  {
    name: 'University of Michigan',
    badge: (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#00274C] text-[10px] font-extrabold text-[#FFCB05]">
        M
      </span>
    ),
  },
]

const quickActions = [
  {
    title: 'Launch a new career',
    to: '/courses',
    icon: Award,
  },
  {
    title: 'Try LearnNest for Business',
    to: '/courses?category=Business',
    icon: Flag,
  },
  {
    title: 'Earn a degree',
    to: '/courses',
    icon: GraduationCap,
  },
]

const categoryChips = [
  { label: 'Business', icon: Briefcase, to: '/courses?category=Business' },
  {
    label: 'Artificial Intelligence',
    icon: Sparkles,
    to: '/courses?category=AI+%26+Machine+Learning',
  },
  { label: 'Data Science', icon: TrendingUp, to: '/courses?category=Data+Science' },
  { label: 'Computer Science', icon: Code2, to: '/courses?category=Web+Development' },
  {
    label: 'Information Technology',
    icon: Monitor,
    to: '/courses?category=Cloud+%26+DevOps',
  },
  { label: 'Personal Development', icon: Rocket, to: '/courses' },
  { label: 'Healthcare', icon: ShieldPlus, to: '/courses' },
  { label: 'Language Learning', icon: Globe, to: '/courses' },
  { label: 'Social Sciences', icon: Users, to: '/courses' },
  { label: 'Arts and Humanities', icon: PenTool, to: '/courses?category=Design' },
  {
    label: 'Physical Science and Engineering',
    icon: FlaskConical,
    to: '/courses?category=Cloud+%26+DevOps',
  },
  { label: 'Math and Logic', icon: LayoutGrid, to: '/courses?category=Data+Science' },
]

function getProviderInitials(provider) {
  return provider
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
}

function PopularMiniCard({ course }) {
  const Icon = categoryIcons[course.category] || Code2
  const gradient = accentGradients[course.accent] || accentGradients.blue
  const badgeStyle =
    providerBadgeStyles[course.provider] || 'bg-[#0056D2] text-white'

  return (
    <Link
      to={`/courses/${course.slug}`}
      id={`popular-card-${course.id}`}
      className="group flex items-center gap-3.5 rounded-xl bg-white p-2.5 shadow-[0_1px_2px_rgba(15,23,42,0.05)] ring-1 ring-slate-200/70 transition hover:-translate-y-0.5 hover:shadow-md hover:ring-brand-200"
    >
      <div
        className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${gradient} text-white shadow-inner`}
      >
        <Icon className="h-7 w-7 opacity-95 transition group-hover:scale-105" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <span
            className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded text-[8px] font-bold ${badgeStyle}`}
          >
            {getProviderInitials(course.provider)}
          </span>
          <span className="truncate">{course.provider}</span>
        </div>

        <h4 className="mt-0.5 line-clamp-1 text-sm font-semibold text-slate-900 transition group-hover:text-[#0056D2]">
          {course.title}
        </h4>

        <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
          <span className="truncate">{course.programType || 'Course'}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex shrink-0 items-center gap-0.5 font-semibold text-slate-700">
            <Star className="h-3 w-3 fill-slate-700 text-slate-700" />
            {course.rating.toFixed(1)}
          </span>
        </p>
      </div>
    </Link>
  )
}

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  )
  const partnerStripRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)')
    const updateMatch = () => setIsDesktop(mediaQuery.matches)
    updateMatch()
    mediaQuery.addEventListener('change', updateMatch)
    return () => mediaQuery.removeEventListener('change', updateMatch)
  }, [])

  const updatePartnerScrollState = () => {
    const el = partnerStripRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 4)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }

  useEffect(() => {
    updatePartnerScrollState()
    window.addEventListener('resize', updatePartnerScrollState)
    return () => window.removeEventListener('resize', updatePartnerScrollState)
  }, [])

  const scrollPartners = (direction) => {
    const el = partnerStripRef.current
    if (!el) return
    el.scrollBy({ left: direction * 300, behavior: 'smooth' })
  }

  const goPrev = () => {
    setActiveSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1))
  }

  const goNext = () => {
    setActiveSlide((prev) => (prev + 1) % totalSlides)
  }

  const trackTransform = isDesktop
    ? `translateX(-${desktopOffsets[activeSlide]}%)`
    : `translateX(-${activeSlide * 100}%)`

  return (
    <div className="overflow-x-clip bg-white">
      {/* Hero Carousel Section */}
      <section aria-label="Featured highlights" className="pt-5 pb-6 sm:pt-6">
        <div className="relative mx-auto max-w-[1440px]">
          <div className="px-4 sm:px-6 lg:pr-0 lg:pl-8">
            <div className="overflow-hidden rounded-[20px] lg:rounded-none">
              <div
                className="flex transition-transform duration-500 ease-out lg:gap-5"
                style={{ transform: trackTransform }}
              >
                {/* Slide 1: Primary Blue Career Hero Card */}
                <article className="relative flex min-h-[290px] w-full shrink-0 flex-col justify-between overflow-hidden rounded-[20px] bg-gradient-to-br from-[#0a56d4] via-[#1b6ce5] to-[#5e97f6] text-white shadow-sm sm:min-h-[310px] sm:justify-center sm:px-10 sm:py-8 lg:w-[46%] lg:px-10">
                  <img
                    src={heroLearner}
                    alt="Smiling learner advancing their career"
                    className="pointer-events-none hidden h-full w-full object-cover object-right sm:absolute sm:inset-0 sm:block"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none hidden bg-gradient-to-r from-[#0a56d4] via-[#0a56d4]/80 via-45% to-transparent sm:absolute sm:inset-0 sm:block lg:via-[#0a56d4]/88 lg:via-48%"
                  />

                  <div className="relative z-10 px-6 pt-7 pb-3 sm:max-w-[300px] sm:p-0">
                    <h1 className="font-display text-[28px] leading-[1.12] font-bold tracking-tight text-white sm:text-[34px] xl:text-[38px]">
                      Start, switch, or advance your career
                    </h1>
                    <p className="mt-3 text-sm leading-relaxed text-blue-50 sm:text-[15px]">
                      Grow with courses from top organizations
                    </p>
                    <Link
                      to="/courses"
                      id="hero-explore-courses"
                      className="mt-5 inline-flex items-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-[#0056D2] shadow-sm transition hover:bg-blue-50 sm:mt-6"
                    >
                      Join for Free
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>

                  {/* Clean mobile-only portrait band so text never overlaps the face */}
                  <div className="relative h-48 w-full overflow-hidden sm:hidden">
                    <img
                      src={heroLearner}
                      alt=""
                      aria-hidden="true"
                      className="h-full w-full object-cover object-[75%_18%]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#1360de] to-transparent"
                    />
                  </div>
                </article>

                {/* Slide 2: Enterprise / Teams Card */}
                <article className="relative flex min-h-[290px] w-full shrink-0 flex-col justify-between overflow-hidden rounded-[20px] bg-[#eef2f8] text-slate-900 shadow-sm sm:min-h-[310px] sm:flex-row sm:items-stretch lg:w-[46%]">
                  <div className="relative z-10 flex flex-col justify-center px-6 py-8 sm:max-w-[58%] sm:px-9 lg:px-10">
                    <h2 className="font-display text-[26px] leading-[1.15] font-bold tracking-tight text-slate-900 sm:text-[30px] xl:text-[33px]">
                      Drive your business forward and empower your talent
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      Train your team with industry leading experts
                    </p>
                    <div>
                      <Link
                        to="/courses"
                        id="hero-teams-cta"
                        className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#0056D2] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#00419E]"
                      >
                        Try LearnNest for Teams
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>

                  <div className="hidden items-center justify-center rounded-l-[72px] bg-white/85 px-6 py-6 sm:flex sm:w-[44%]">
                    <div className="grid w-full grid-cols-3 gap-3 text-center">
                      {partnerMarks.map((partner) => (
                        <div
                          key={partner.name}
                          className="flex h-12 items-center justify-center rounded-lg bg-slate-50/90 px-1.5"
                        >
                          <span className={partner.style}>{partner.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>

                {/* Slide 3: AI Track Dark Card */}
                <article className="relative flex min-h-[290px] w-full shrink-0 flex-col justify-center overflow-hidden rounded-[20px] bg-gradient-to-br from-[#0b0e14] via-[#121c2d] to-[#002d72] px-6 py-8 text-white shadow-sm sm:min-h-[310px] sm:px-10 lg:w-[46%]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-[#1b6ce5]/35 blur-3xl"
                  />
                  <div className="relative z-10 max-w-sm">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-blue-300 uppercase">
                      <Sparkles className="h-3.5 w-3.5" />
                      Trending AI Track
                    </span>
                    <h2 className="mt-3 font-display text-[28px] leading-[1.15] font-bold tracking-tight text-white sm:text-[32px]">
                      AI skills built for what’s next
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      Master machine learning fundamentals, prompt workflows, and practical deployments.
                    </p>
                    <Link
                      to="/courses?category=AI+%26+Machine+Learning"
                      id="hero-ai-cta"
                      className="mt-6 inline-flex items-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
                    >
                      Explore AI Courses
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              </div>
            </div>
          </div>

          {/* Desktop Carousel Arrow Controls */}
          <button
            type="button"
            aria-label="Previous slide"
            onClick={goPrev}
            className="absolute top-1/2 left-3 z-20 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-700 shadow-md transition hover:bg-white hover:text-[#0056D2] lg:inline-flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            aria-label="Next slide"
            onClick={goNext}
            className="absolute top-1/2 right-4 z-20 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-700 shadow-md transition hover:bg-white hover:text-[#0056D2] lg:inline-flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Pagination Dots */}
          <div className="mt-4 flex items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
              {Array.from({ length: totalSlides }).map((_, index) => {
                const isActive = activeSlide === index
                return (
                  <button
                    key={index}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Go to slide ${index + 1}`}
                    onClick={() => setActiveSlide(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-6 bg-slate-800'
                        : 'w-2 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                )
              })}
            </div>

            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                aria-label="Previous slide"
                onClick={goPrev}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={goNext}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* New and Popular 3-Column Section */}
      <section
        id="new-and-popular"
        className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10"
      >
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
          New and popular
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {popularColumns.map((column) => (
            <div
              key={column.id}
              className="flex flex-col rounded-2xl bg-[#eef4fc] p-4 sm:p-5"
            >
              <Link
                to={column.to}
                className="group mb-4 inline-flex items-center gap-1.5 self-start font-display text-[17px] font-bold text-slate-900 transition hover:text-[#0056D2]"
              >
                {column.title}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>

              <div className="flex flex-col gap-3">
                {column.items.map((course) => (
                  <PopularMiniCard key={course.id} course={course} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Leading Universities and Companies Logo Pill Strip */}
      <section
        id="partner-strip"
        className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8"
      >
        <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
          Learn from 350+ leading universities and companies
        </h2>

        <div className="relative mt-5">
          <div
            ref={partnerStripRef}
            onScroll={updatePartnerScrollState}
            className="flex items-center gap-3 overflow-x-auto scroll-smooth py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {partnerPills.map((partner) => (
              <Link
                key={partner.name}
                to="/courses"
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200/90 bg-white px-4 py-2.5 text-sm font-medium whitespace-nowrap text-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition hover:border-brand-200 hover:bg-brand-50/40"
              >
                {partner.badge}
                <span>{partner.name}</span>
              </Link>
            ))}
          </div>

          {canScrollLeft && (
            <button
              type="button"
              aria-label="Scroll partners left"
              onClick={() => scrollPartners(-1)}
              className="absolute top-1/2 left-1 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-700 shadow-md transition hover:text-[#0056D2] sm:inline-flex"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          )}

          {canScrollRight && (
            <button
              type="button"
              aria-label="Scroll partners right"
              onClick={() => scrollPartners(1)}
              className="absolute top-1/2 right-1 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-700 shadow-md transition hover:text-[#0056D2] sm:inline-flex"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </section>

      {/* 3 Quick-Action Cards */}
      <section
        id="quick-actions"
        aria-label="Quick actions"
        className="mx-auto max-w-[1440px] px-4 py-4 sm:px-6 lg:px-8 lg:py-6"
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {quickActions.map(({ title, to, icon: Icon }) => (
            <Link
              key={title}
              to={to}
              className="group relative flex min-h-[104px] items-center justify-between overflow-hidden rounded-2xl border border-slate-200/70 bg-gradient-to-r from-[#f3f6fc] via-[#f5f7fd] to-[#f1effb] px-6 py-6 transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md"
            >
              <span className="relative z-10 pr-4 font-display text-lg font-bold text-slate-900 transition group-hover:text-[#0056D2]">
                {title}
              </span>

              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -rotate-6 rounded-2xl bg-indigo-100/70 transition group-hover:scale-105"
                />
                <Icon
                  className="relative z-10 h-9 w-9 text-[#0056D2] transition group-hover:scale-105"
                  strokeWidth={1.6}
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Explore Categories Pill Chips */}
      <section
        id="explore-categories"
        className="mx-auto max-w-[1440px] px-4 pt-6 pb-14 sm:px-6 lg:px-8 lg:pt-8 lg:pb-16"
      >
        <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
          Explore categories
        </h2>

        <div className="mt-5 flex flex-wrap gap-2.5 sm:gap-3">
          {categoryChips.map(({ label, icon: Icon, to }) => (
            <Link
              key={label}
              to={to}
              className="inline-flex items-center gap-2 rounded-full bg-[#eef4fc] px-4 py-2.5 text-sm font-medium text-slate-800 transition hover:bg-[#dce9fb] hover:text-[#0056D2]"
            >
              <Icon className="h-4 w-4 text-slate-700" strokeWidth={1.8} />
              <span>{label}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
