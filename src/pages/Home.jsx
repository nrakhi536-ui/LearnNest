import {
  ArrowRight,
  Award,
  BarChart3,
  Binoculars,
  Briefcase,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Cloud,
  Code2,
  Cpu,
  Flag,
  FlaskConical,
  Globe,
  GraduationCap,
  Info,
  LayoutGrid,
  Monitor,
  Palette,
  PenTool,
  Rocket,
  ShieldPlus,
  Shuffle,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Video,
  X,
  Zap,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import careerContentCreator from '../assets/career-content-creator.jpg'
import careerDataAnalyst from '../assets/career-data-analyst.jpg'
import careerDataScientist from '../assets/career-data-scientist.jpg'
import careerItPm from '../assets/career-it-pm.jpg'
import careerMlEngineer from '../assets/career-ml-engineer.jpg'
import heroLearner from '../assets/hero-learner.jpg'
import promoBusiness from '../assets/promo-business.jpg'
import promoPlus from '../assets/promo-plus.jpg'
import { useAuth } from '../context/AuthContext'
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

const trendingColumns = [
  {
    id: 'python',
    title: 'Python',
    to: '/courses?q=Python',
    items: courses.filter((course) => course.trendingGroup === 'python').slice(0, 3),
  },
  {
    id: 'data_analytics',
    title: 'Data Analytics',
    to: '/courses?category=Data+Science',
    items: courses
      .filter((course) => course.trendingGroup === 'data_analytics')
      .slice(0, 3),
  },
  {
    id: 'project_management',
    title: 'Project Management',
    to: '/courses?category=Business',
    items: courses
      .filter((course) => course.trendingGroup === 'project_management')
      .slice(0, 3),
  },
]

const learningGoals = [
  { id: 'start', label: 'Start my career', icon: Rocket },
  { id: 'change', label: 'Change my career', icon: Shuffle },
  { id: 'grow', label: 'Grow in my current role', icon: TrendingUp },
  { id: 'explore', label: 'Explore topics outside of work', icon: Binoculars },
]

const careerRoles = [
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    description:
      'A Data Scientist analyzes large datasets to uncover insights, using Python, SQL, and statistical models.',
    salary: '₹417,895 median salary',
    jobs: '52,829 jobs available',
    image: careerDataScientist,
    icon: Zap,
    accentBg: 'bg-amber-50',
    iconBg: 'bg-amber-500/90 text-white',
    to: '/courses?category=Data+Science',
  },
  {
    id: 'ml-engineer',
    title: 'Machine Learning Engineer',
    description:
      'A Machine Learning Engineer builds and optimizes algorithms that enable systems to learn from data.',
    salary: '₹680,450 median salary',
    jobs: '38,140 jobs available',
    image: careerMlEngineer,
    icon: Cpu,
    accentBg: 'bg-amber-50',
    iconBg: 'bg-amber-500/90 text-white',
    to: '/courses?category=AI+%26+Machine+Learning',
  },
  {
    id: 'content-creator',
    title: 'Content Creator',
    description:
      'A Content Creator produces a variety of engaging formats for digital channels, brands, and audiences.',
    salary: '₹340,200 median salary',
    jobs: '41,620 jobs available',
    image: careerContentCreator,
    icon: PenTool,
    accentBg: 'bg-slate-100',
    iconBg: 'bg-[#002664] text-white',
    to: '/courses?category=Design',
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    description:
      'A Data Analyst collects, cleans, and interprets data using tools like Excel, SQL, and BI dashboards.',
    salary: '₹299,114 median salary',
    jobs: '61,529 jobs available',
    image: careerDataAnalyst,
    icon: BarChart3,
    accentBg: 'bg-amber-50',
    iconBg: 'bg-amber-500/90 text-white',
    to: '/courses?category=Data+Science',
  },
  {
    id: 'it-pm',
    title: 'IT Project Manager',
    description:
      'An IT Project Manager plans and delivers IT projects on time and within budget across technical teams.',
    salary: '₹715,599 median salary',
    jobs: '59,357 jobs available',
    image: careerItPm,
    icon: ClipboardList,
    accentBg: 'bg-blue-50',
    iconBg: 'bg-[#0056D2] text-white',
    to: '/courses?category=Business',
  },
]

const testimonials = [
  {
    name: 'Sarah W.',
    initials: 'SW',
    avatarBg: 'from-rose-400 to-amber-500',
    quote:
      "LearnNest's reputation for high-quality content, paired with its flexible structure, made it possible for me to dive into data analytics while managing family, health, and everyday life.",
  },
  {
    name: 'Noeris B.',
    initials: 'NB',
    avatarBg: 'from-teal-500 to-cyan-600',
    quote:
      "LearnNest rebuilt my confidence and showed me I could dream bigger. It wasn't just about gaining knowledge—it was about believing in my potential again.",
  },
  {
    name: 'Abdullahi M.',
    initials: 'AM',
    avatarBg: 'from-blue-600 to-indigo-700',
    quote:
      'I now feel more prepared to take on leadership roles and have already started mentoring some of my colleagues.',
  },
  {
    name: 'Anas A.',
    initials: 'AA',
    avatarBg: 'from-slate-600 to-slate-800',
    quote:
      'Learning with LearnNest has expanded my professional expertise by giving me access to cutting-edge research, practical tools, and global perspectives.',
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

const faqs = [
  {
    id: 'accredited',
    question: 'Is LearnNest accredited, and are LearnNest certificates recognized by employers?',
    answer:
      'LearnNest partners with leading universities and industry organizations to offer high-quality courses and certificates. While LearnNest itself is not an accrediting body, certificates earned through our platform are widely recognized by employers as proof of practical, job-ready skills.',
  },
  {
    id: 'worth-it',
    question: 'Is a LearnNest certificate worth it?',
    answer:
      'Yes. A LearnNest certificate helps you demonstrate structured learning, hands-on project experience, and commitment to growth on your resume and LinkedIn profile. Many learners use certificates to land interviews, switch roles, or qualify for promotions.',
  },
  {
    id: 'plus',
    question: 'What is LearnNest Plus, and is it worth it?',
    answer:
      'LearnNest Plus is an all-access subscription giving you unlimited enrollment across thousands of courses, guided projects, specializations, and professional certificates. If you plan to take more than a couple of courses a year, LearnNest Plus offers significant savings.',
  },
  {
    id: 'free-courses',
    question: 'Does LearnNest offer free online courses?',
    answer:
      'Yes. You can audit many courses on LearnNest for free, giving you access to video lectures and core reading materials. You only need to upgrade or subscribe if you want graded assignments, hands-on projects, and a shareable certificate.',
  },
  {
    id: 'popular-courses',
    question: 'What are the most popular courses on LearnNest?',
    answer:
      'Our most popular programs span Python programming, Data Analytics, Machine Learning, Generative AI, Cloud & DevOps, UI/UX Design, and IT Project Management—designed by industry practitioners to build real-world portfolios.',
  },
  {
    id: 'career-help',
    question: 'How can LearnNest help me get a job or advance my career?',
    answer:
      'LearnNest combines structured career pathways with practical portfolio projects, resume-ready certificates, and role-specific skills training aligned with in-demand jobs across technology, design, data, and business.',
  },
  {
    id: 'for-business',
    question: 'What is LearnNest for Business, and how much does it cost?',
    answer:
      'LearnNest for Business equips teams and organizations with curated learning tracks, skill analytics, and flexible seat management. Pricing scales by team size and plan tier, with custom options available for enterprise deployments.',
  },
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
  const { user, isAuthenticated, completeOnboarding } = useAuth()
  const [activeSlide, setActiveSlide] = useState(0)
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  )
  const partnerStripRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const [selectedGoal, setSelectedGoal] = useState(null)
  const [openFaq, setOpenFaq] = useState(null)
  const [showTermsBanner, setShowTermsBanner] = useState(true)
  const [showGoalBanner, setShowGoalBanner] = useState(true)
  const [bannerGoalDraft, setBannerGoalDraft] = useState(undefined)
  const [goalSaved, setGoalSaved] = useState(false)

  const bannerGoal =
    bannerGoalDraft !== undefined ? bannerGoalDraft : user?.selectedGoal || null

  const firstName = (user?.name || 'Learner').trim().split(/\s+/)[0] || 'Learner'

  const handleBannerGoalSave = () => {
    if (!bannerGoal) return
    completeOnboarding(bannerGoal)
    setGoalSaved(true)
    window.setTimeout(() => {
      setShowGoalBanner(false)
      setGoalSaved(false)
    }, 1200)
  }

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
      {isAuthenticated && (
        <>
          {/* Subtle Top Welcome Band */}
          <div className="border-b border-[#e5eefb] bg-[#f2f7fd]">
            <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8">
              <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-[26px]">
                Welcome, {firstName}
              </h1>
            </div>
          </div>

          {/* Logged-in Dismissible Banners */}
          {(showTermsBanner || showGoalBanner) && (
            <div className="mx-auto max-w-[1440px] space-y-5 px-4 pt-6 pb-2 sm:px-6 lg:px-8">
              {showTermsBanner && (
                <div
                  role="alert"
                  id="home-terms-banner"
                  className="flex items-start justify-between gap-4 rounded-xl bg-[#eaf2fd] px-5 py-4 sm:px-6 sm:py-5"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0056D2] text-white">
                      <Info className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                    <div>
                      <h2 className="text-[15px] font-bold text-slate-900">
                        Terms &amp; Privacy Update
                      </h2>
                      <p className="mt-1 text-sm leading-relaxed text-slate-700">
                        We&apos;ve updated our{' '}
                        <Link
                          to="/courses"
                          className="font-medium text-[#0056D2] hover:underline"
                        >
                          Terms of Use
                        </Link>{' '}
                        and{' '}
                        <Link
                          to="/courses"
                          className="font-medium text-[#0056D2] hover:underline"
                        >
                          Privacy Notice
                        </Link>
                        . By continuing to use LearnNest, you accept the updated{' '}
                        <Link
                          to="/courses"
                          className="font-medium text-[#0056D2] hover:underline"
                        >
                          Terms of Use
                        </Link>{' '}
                        and acknowledge the{' '}
                        <Link
                          to="/courses"
                          className="font-medium text-[#0056D2] hover:underline"
                        >
                          Privacy Notice
                        </Link>
                        .
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label="Dismiss terms and privacy update"
                    onClick={() => setShowTermsBanner(false)}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-600 transition hover:bg-white/70 hover:text-slate-900"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}

              {showGoalBanner && (
                <div
                  id="home-goal-banner"
                  className="rounded-xl bg-[#eaf2fd] px-5 py-5 sm:px-6 sm:py-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="text-[15px] font-bold text-slate-900">
                      Select your goal to personalize your recommendations
                    </h2>
                    <button
                      type="button"
                      aria-label="Dismiss goal selection banner"
                      onClick={() => setShowGoalBanner(false)}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-600 transition hover:bg-white/70 hover:text-slate-900"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div
                    role="radiogroup"
                    aria-label="Personalization goal"
                    className="mt-4 flex flex-wrap items-center gap-3"
                  >
                    {learningGoals.map(({ id, label, icon: Icon }) => {
                      const isSelected = bannerGoal === label
                      return (
                        <button
                          key={id}
                          type="button"
                          id={`home-banner-goal-${id}`}
                          role="radio"
                          aria-checked={isSelected}
                          onClick={() => {
                            setBannerGoalDraft(label)
                            setGoalSaved(false)
                          }}
                          className={`inline-flex items-center gap-2.5 rounded-full bg-white py-2 pr-4 pl-2 text-sm font-medium text-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition hover:ring-1 hover:ring-[#0056D2]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0056D2] ${
                            isSelected
                              ? 'ring-2 ring-[#0056D2] text-slate-900'
                              : 'ring-1 ring-slate-200/80'
                          }`}
                        >
                          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0056D2] text-white">
                            <Icon className="h-3.5 w-3.5" strokeWidth={2.2} />
                          </span>
                          <span>{label}</span>
                        </button>
                      )
                    })}
                  </div>

                  <div className="mt-4 flex items-center gap-3">
                    <button
                      type="button"
                      id="home-banner-goal-next"
                      disabled={!bannerGoal || goalSaved}
                      onClick={handleBannerGoalSave}
                      className={`inline-flex items-center justify-center rounded-md px-4 py-1.5 text-sm font-semibold transition ${
                        goalSaved
                          ? 'bg-emerald-600 text-white'
                          : bannerGoal
                            ? 'cursor-pointer bg-[#0056D2] text-white shadow-sm hover:bg-[#00419E]'
                            : 'cursor-not-allowed bg-transparent px-1 text-slate-400'
                      }`}
                    >
                      {goalSaved ? 'Saved!' : 'Next'}
                    </button>
                    {goalSaved && (
                      <span className="text-xs font-medium text-emerald-700">
                        Your recommendations have been personalized.
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </>
      )}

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
        className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10"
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

      {/* 1. Trending Searches 3-Column Section */}
      <section
        id="trending-searches"
        className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10"
      >
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
          Trending searches
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {trendingColumns.map((column) => (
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

      {/* 2. Side-by-Side Promo Banners */}
      <section
        id="promo-banners"
        aria-label="LearnNest Plus and Business"
        className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8"
      >
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Bright Blue LearnNest PLUS Banner */}
          <article className="relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-[20px] bg-gradient-to-br from-[#0056D2] via-[#0d62df] to-[#1a73e8] text-white shadow-sm sm:min-h-[260px] sm:justify-center">
            <img
              src={promoPlus}
              alt="Learner holding a tablet"
              className="pointer-events-none hidden h-full w-full object-cover object-right sm:absolute sm:inset-0 sm:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none hidden bg-gradient-to-r from-[#0056D2] via-[#0056D2]/95 via-50% to-transparent sm:absolute sm:inset-0 sm:block"
            />

            <div className="relative z-10 px-7 py-8 sm:max-w-[330px] sm:px-9">
              <div className="flex items-center gap-2">
                <span className="font-display text-2xl font-extrabold tracking-tight text-white">
                  learnnest
                </span>
                <span className="rounded bg-white px-2 py-0.5 text-[11px] font-extrabold tracking-wider text-[#0056D2]">
                  PLUS
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl leading-[1.2] font-bold tracking-tight text-white sm:text-[26px]">
                Unlock 10,000+ courses with a subscription
              </h3>
              <Link
                to="/courses"
                id="promo-plus-cta"
                className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-white transition hover:text-blue-100"
              >
                Start 7-day free trial
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="relative h-44 w-full overflow-hidden sm:hidden">
              <img
                src={promoPlus}
                alt=""
                aria-hidden="true"
                className="h-full w-full object-cover object-[78%_15%]"
              />
            </div>
          </article>

          {/* Dark Navy LearnNest for Business Banner */}
          <article className="relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-[20px] bg-gradient-to-br from-[#001f5b] via-[#002868] to-[#003480] text-white shadow-sm sm:min-h-[260px] sm:justify-center">
            <img
              src={promoBusiness}
              alt="Smiling business leader holding a tablet"
              className="pointer-events-none hidden h-full w-full object-cover object-right sm:absolute sm:inset-0 sm:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none hidden bg-gradient-to-r from-[#001f5b] via-[#001f5b]/95 via-50% to-transparent sm:absolute sm:inset-0 sm:block"
            />

            <div className="relative z-10 px-7 py-8 sm:max-w-[330px] sm:px-9">
              <p className="font-display text-xl tracking-tight text-white">
                <span className="font-extrabold">learnnest</span>{' '}
                <span className="font-normal text-blue-200">for business</span>
              </p>
              <h3 className="mt-4 font-display text-2xl leading-[1.2] font-bold tracking-tight text-white sm:text-[26px]">
                Drive your business forward and empower your teams
              </h3>
              <Link
                to="/courses?category=Business"
                id="promo-business-cta"
                className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-white transition hover:text-blue-200"
              >
                Try LearnNest for Business
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="relative h-44 w-full overflow-hidden sm:hidden">
              <img
                src={promoBusiness}
                alt=""
                aria-hidden="true"
                className="h-full w-full object-cover object-[78%_15%]"
              />
            </div>
          </article>
        </div>
      </section>

      {/* 3. Goal Selector Bar */}
      <section
        id="goal-selector"
        className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8"
      >
        <div className="flex flex-col gap-5 rounded-2xl bg-[#eef4fc] px-5 py-6 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="shrink-0 font-display text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
            What brings you to LearnNest today?
          </h2>

          <div className="flex flex-wrap gap-3 lg:justify-end">
            {learningGoals.map(({ id, label, icon: Icon }) => {
              const isSelected = selectedGoal === id
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() =>
                    setSelectedGoal((prev) => (prev === id ? null : id))
                  }
                  className={`inline-flex items-center gap-3 rounded-xl border bg-white px-3.5 py-2.5 text-left text-sm font-semibold text-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition ${
                    isSelected
                      ? 'border-[#0056D2] bg-brand-50/40 ring-2 ring-[#0056D2]/25'
                      : 'border-slate-200 hover:border-brand-200 hover:shadow-sm'
                  }`}
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0056D2] text-white">
                    <Icon className="h-4.5 w-4.5" strokeWidth={2} />
                  </span>
                  <span>{label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. Explore Careers 5-Column Row (horizontally scrollable on mobile) */}
      <section
        id="explore-careers"
        className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10"
      >
        <div className="flex items-baseline gap-4">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
            Explore careers
          </h2>
          <Link
            to="/courses"
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#0056D2] transition hover:text-[#00419E]"
          >
            Explore all
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-5 flex gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-5 lg:overflow-visible lg:pb-0">
          {careerRoles.map((role) => {
            const Icon = role.icon
            return (
              <Link
                key={role.id}
                to={role.to}
                id={`career-card-${role.id}`}
                className="group flex w-[238px] shrink-0 flex-col rounded-2xl border border-slate-200 bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md lg:w-auto"
              >
                <div
                  className={`relative h-36 overflow-hidden rounded-xl ${role.accentBg}`}
                >
                  {role.image ? (
                    <img
                      src={role.image}
                      alt={role.title}
                      className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="relative flex h-full w-full items-end justify-center overflow-hidden bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200">
                      <div
                        aria-hidden="true"
                        className="absolute -bottom-8 h-36 w-44 rounded-t-full bg-[#002664]"
                      />
                      <div className="relative z-10 mb-5 flex items-center gap-2.5">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-500 text-white shadow-md">
                          <Video className="h-6 w-6" />
                        </span>
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#002664] shadow-md">
                          <PenTool className="h-5 w-5" />
                        </span>
                      </div>
                    </div>
                  )}

                  <span
                    className={`absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-lg shadow-sm ${role.iconBg}`}
                  >
                    <Icon className="h-4 w-4" strokeWidth={2} />
                  </span>
                </div>

                <div className="flex flex-1 flex-col px-1.5 pt-4 pb-2">
                  <h3 className="font-display text-[17px] font-bold text-slate-900 transition group-hover:text-[#0056D2]">
                    {role.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-slate-600">
                    {role.description}
                  </p>

                  <div className="mt-auto space-y-0.5 pt-5 text-xs text-slate-600">
                    <p>
                      <span className="font-bold text-slate-900">
                        {role.salary.split(' ')[0]}
                      </span>{' '}
                      {role.salary.split(' ').slice(1).join(' ')}
                    </p>
                    <p>
                      <span className="font-bold text-slate-900">
                        {role.jobs.split(' ')[0]}
                      </span>{' '}
                      {role.jobs.split(' ').slice(1).join(' ')}
                    </p>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* 5. Dark Navy 91% Stats Banner */}
      <section
        id="outcomes-banner"
        className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8"
      >
        <div className="relative flex flex-col items-start justify-between gap-8 overflow-hidden rounded-[20px] bg-gradient-to-r from-[#001a4d] via-[#002868] to-[#003580] px-7 py-10 text-white shadow-sm sm:px-12 md:flex-row md:items-center lg:py-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#1b6ce5]/20 blur-3xl"
          />

          <div className="relative z-10 max-w-xl">
            <h2 className="font-display text-2xl leading-[1.2] font-bold tracking-tight text-white sm:text-[30px]">
              91% of learners achieved a positive career outcome
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-blue-100 sm:text-[15px]">
              They reported new job opportunities, increased knowledge, and
              improved work performance.
            </p>
            <Link
              to="/courses"
              id="outcomes-learn-more"
              className="group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-white transition hover:text-cyan-200"
            >
              Learn more
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Crisp SVG Circular 91% Progress Graphic */}
          <div className="relative z-10 flex shrink-0 items-center justify-center self-center md:mr-4">
            <svg
              viewBox="0 0 210 210"
              className="h-44 w-44 sm:h-52 sm:w-52"
              role="img"
              aria-label="91 percent positive career outcome"
            >
              <defs>
                <linearGradient id="outcomeRingGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0ea5e9" />
                  <stop offset="50%" stopColor="#2563eb" />
                  <stop offset="100%" stopColor="#2dd4bf" />
                </linearGradient>
              </defs>
              {/* Subtle outer accent arc */}
              <circle
                cx="105"
                cy="105"
                r="98"
                fill="none"
                stroke="#2dd4bf"
                strokeOpacity="0.45"
                strokeWidth="2"
              />
              {/* Background ring track (the remaining 9%) */}
              <circle
                cx="105"
                cy="105"
                r="76"
                fill="none"
                stroke="#e2e8f0"
                strokeOpacity="0.92"
                strokeWidth="32"
              />
              {/* Active 91% gradient arc */}
              <circle
                cx="105"
                cy="105"
                r="76"
                fill="none"
                stroke="url(#outcomeRingGrad)"
                strokeWidth="32"
                strokeDasharray="477.52"
                strokeDashoffset="42.98"
                transform="rotate(-90 105 105)"
              />
              {/* Inner dashed tick ring */}
              <circle
                cx="105"
                cy="105"
                r="55"
                fill="none"
                stroke="#ffffff"
                strokeOpacity="0.35"
                strokeWidth="2"
                strokeDasharray="2 7"
              />
              {/* Center navy disc */}
              <circle cx="105" cy="105" r="46" fill="#001d52" />
              <text
                x="105"
                y="115"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="32"
                fontWeight="800"
                fontFamily="Plus Jakarta Sans, Inter, sans-serif"
              >
                91%
              </text>
            </svg>
          </div>
        </div>
      </section>

      {/* 6. Testimonials: Why People Choose LearnNest */}
      <section
        id="testimonials"
        className="mx-auto max-w-[1440px] px-4 pt-6 pb-14 sm:px-6 lg:px-8 lg:pt-8 lg:pb-16"
      >
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
          Why people choose LearnNest
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((item) => (
            <article
              key={item.name}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition hover:shadow-md"
            >
              <div className="flex items-center gap-3.5">
                <span
                  aria-hidden="true"
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${item.avatarBg} text-sm font-bold text-white ring-2 ring-slate-100`}
                >
                  {item.initials}
                </span>
                <h3 className="font-display text-sm font-bold text-slate-900">
                  {item.name}
                </h3>
              </div>

              <blockquote className="mt-4 text-sm leading-relaxed text-slate-600">
                “{item.quote}”
              </blockquote>
            </article>
          ))}
        </div>
      </section>

      {/* 7. Frequently Asked Questions Accordion */}
      <section
        id="faq"
        className="mx-auto max-w-[1440px] px-4 pt-4 pb-12 sm:px-6 lg:px-8 lg:pb-16"
      >
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
          Frequently asked questions
        </h2>

        <div className="mt-5 divide-y divide-slate-200 border-y border-slate-200">
          {faqs.map((faq) => {
            const isOpen = openFaq === faq.id
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  id={`faq-trigger-${faq.id}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  onClick={() =>
                    setOpenFaq((prev) => (prev === faq.id ? null : faq.id))
                  }
                  className="flex w-full items-center gap-3.5 py-4.5 text-left transition hover:bg-slate-50/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0056D2]/40 focus-visible:ring-inset sm:py-5"
                >
                  <ChevronDown
                    className={`h-4.5 w-4.5 shrink-0 text-slate-700 transition-transform duration-300 ease-out ${
                      isOpen ? 'rotate-180 text-[#0056D2]' : ''
                    }`}
                    strokeWidth={2.2}
                  />
                  <span className="text-[15px] font-semibold text-slate-900 sm:text-base">
                    {faq.question}
                  </span>
                </button>

                <div
                  id={`faq-panel-${faq.id}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${faq.id}`}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 pl-8 text-sm leading-relaxed text-slate-600 sm:max-w-4xl">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <p className="mt-12 text-xs leading-relaxed text-slate-500">
          ¹ Median salary and job opening data are illustrative estimates inspired by industry job postings reports.
          <br />
          Content Creator, Machine Learning Engineer, and Data Scientist (2025–2026)
          <br />
          All other job roles (2026)
        </p>
      </section>
    </div>
  )
}
