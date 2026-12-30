import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Compass,
  Sparkles,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLearning } from '../context/LearningContext'
import courses from '../data/courses.json'

const accentBars = {
  blue: 'from-blue-600 to-blue-800',
  teal: 'from-teal-600 to-cyan-800',
  amber: 'from-amber-500 to-orange-700',
  indigo: 'from-indigo-600 to-slate-900',
  slate: 'from-slate-700 to-slate-950',
  emerald: 'from-emerald-600 to-teal-800',
}

const TABS = [
  { id: 'in-progress', label: 'In Progress' },
  { id: 'completed', label: 'Completed' },
  { id: 'certificates', label: 'Certificates' },
]

function getTimeGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

function JourneyIllustration() {
  return (
    <svg
      viewBox="0 0 260 175"
      fill="none"
      aria-hidden="true"
      className="h-auto w-[210px] shrink-0 select-none lg:w-[240px]"
    >
      {/* Left trees */}
      <g>
        <rect x="42" y="88" width="5" height="22" rx="1" fill="#7c5229" />
        <polygon points="44.5,38 28,90 61,90" fill="#5aa846" />
        <polygon points="44.5,38 44.5,90 61,90" fill="#3f8530" />
        <rect x="18" y="102" width="4" height="14" rx="1" fill="#7c5229" />
        <polygon points="20,66 8,104 32,104" fill="#63b34c" />
        <polygon points="20,66 20,104 32,104" fill="#448e34" />
      </g>

      {/* Main isometric lavender platform */}
      <polygon points="62,108 164,66 232,102 130,144" fill="#d8cbff" />
      <polygon points="62,108 130,144 130,154 62,118" fill="#8b5cf6" />
      <polygon points="130,144 232,102 232,112 130,154" fill="#7042d9" />

      {/* Bridge / stairs from foreground */}
      <g>
        <polygon points="60,150 116,120 128,127 72,157" fill="#c4b5fd" />
        <line x1="60" y1="150" x2="60" y2="136" stroke="#7c3aed" strokeWidth="1.8" />
        <line x1="78" y1="140" x2="78" y2="126" stroke="#7c3aed" strokeWidth="1.8" />
        <line x1="96" y1="130" x2="96" y2="116" stroke="#7c3aed" strokeWidth="1.8" />
        <line x1="114" y1="120" x2="114" y2="106" stroke="#7c3aed" strokeWidth="1.8" />
        <line x1="60" y1="136" x2="114" y2="106" stroke="#7c3aed" strokeWidth="2" />
      </g>

      {/* Scroll on platform */}
      <g transform="translate(86 72)">
        <path
          d="M12 18 L52 4 C58 2 62 12 56 16 L16 30 Z"
          fill="#c4b5fd"
          stroke="#7c3aed"
          strokeWidth="1"
        />
        <ellipse cx="14" cy="24" rx="5.5" ry="7.5" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1" />
        <ellipse cx="14" cy="24" rx="2.2" ry="3.2" fill="#8b5cf6" />
      </g>

      {/* Golden Arch / Doorway */}
      <g>
        <path
          d="M148 92 L148 50 C148 26 190 22 190 46 L190 88 L148 92Z"
          fill="#facc15"
        />
        <path
          d="M168 90 L168 48 C168 32 190 26 190 46 L190 88 L168 90Z"
          fill="#eab308"
        />
        <path
          d="M159 91 L159 56 C159 42 178 40 178 54 L178 89 Z"
          fill="#a16207"
        />
        <path
          d="M159 91 L178 89 L169 82 L159 83 Z"
          fill="#fef08a"
          opacity="0.7"
        />
      </g>

      {/* Right tree */}
      <g>
        <rect x="214" y="92" width="5" height="22" rx="1" fill="#7c5229" />
        <polygon points="216.5,42 198,94 235,94" fill="#5aa846" />
        <polygon points="216.5,42 216.5,94 235,94" fill="#3f8530" />
      </g>

      {/* Foreground stepping stones + location pin */}
      <ellipse cx="32" cy="148" rx="9" ry="5" fill="#a78bfa" />
      <ellipse cx="18" cy="136" rx="7" ry="4" fill="#c4b5fd" />
      <ellipse cx="52" cy="160" rx="14" ry="7" fill="#c4b5fd" />
      <ellipse cx="52" cy="158" rx="10" ry="5" fill="#2e1065" />
      <path
        d="M52 132 C45 132 41 137 41 143 C41 151 52 160 52 160 C52 160 63 151 63 143 C63 137 59 132 52 132Z"
        fill="#facc15"
      />
      <circle cx="52" cy="142" r="4" fill="#eab308" />
    </svg>
  )
}

function EmptyBookIllustration() {
  return (
    <svg
      viewBox="0 0 180 155"
      fill="none"
      aria-hidden="true"
      className="mx-auto h-36 w-auto select-none"
    >
      {/* Light beam */}
      <polygon points="56,36 124,36 112,102 68,102" fill="url(#learnBeam)" />
      <defs>
        <linearGradient id="learnBeam" x1="90" y1="36" x2="90" y2="102" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#99f6e4" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#5eead4" stopOpacity="0.45" />
        </linearGradient>
      </defs>

      {/* Bottom pink slab */}
      <polygon points="90,148 36,120 90,94 144,120" fill="#f9a8d4" />
      <polygon points="36,120 90,148 90,154 36,126" fill="#ec4899" />
      <polygon points="90,148 144,120 144,126 90,154" fill="#db2777" />

      {/* Middle purple slab */}
      <polygon points="90,126 42,102 90,78 138,102" fill="#ddd6fe" />
      <polygon points="42,102 90,126 90,132 42,108" fill="#a78bfa" />
      <polygon points="90,126 138,102 138,108 90,132" fill="#7c3aed" />

      {/* Dark portal oval */}
      <ellipse cx="90" cy="102" rx="18" ry="11" fill="#064e3b" />

      {/* Floating book */}
      <g transform="rotate(-12 90 48)">
        <polygon points="62,28 106,12 122,42 78,58" fill="#1e293b" />
        <polygon points="62,28 78,58 84,64 68,34" fill="#a78bfa" />
        <polygon points="78,58 122,42 128,48 84,64" fill="#ede9fe" />
        <polygon points="68,26 108,12 122,38 82,52" fill="#c4b5fd" />
        <line x1="78" y1="30" x2="104" y2="21" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" />
        <line x1="82" y1="37" x2="100" y2="30" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  )
}

export default function MyLearning() {
  const { user, isAuthenticated } = useAuth()
  const { enrolledSlugs, getCourseProgress } = useLearning()
  const [activeTab, setActiveTab] = useState('in-progress')

  const firstName = (user?.name || 'Learner').trim().split(/\s+/)[0] || 'Learner'
  const avatarLabel = (user?.initials || user?.name || 'LN').slice(0, 2).toUpperCase()
  const greeting = isAuthenticated
    ? `${getTimeGreeting()}, ${firstName}`
    : 'My Learning'

  const enrolledCourses = enrolledSlugs
    .map((slug) => courses.find((course) => course.slug === slug))
    .filter(Boolean)

  const inProgressCourses = enrolledCourses.filter(
    (course) => getCourseProgress(course).percentage < 100
  )
  const completedCourses = enrolledCourses.filter(
    (course) => getCourseProgress(course).percentage === 100
  )
  const certificateCourses = completedCourses

  const tabCourses =
    activeTab === 'in-progress'
      ? inProgressCourses
      : activeTab === 'completed'
        ? completedCourses
        : certificateCourses

  const emptyCopy =
    activeTab === 'in-progress'
      ? {
          title: 'Start your learning journey',
          description:
            'Enroll in a course to begin tracking progress in My Learning. Set a career goal for more personalized recommendations.',
        }
      : activeTab === 'completed'
        ? {
            title: 'No completed courses yet',
            description:
              'Complete all lessons in an enrolled course and it will appear here so you can review it anytime.',
          }
        : {
            title: 'No certificates earned yet',
            description:
              'Finish a course to unlock your shareable LearnNest certificate and showcase your new skills.',
          }

  return (
    <div className="min-h-[calc(100vh-12rem)] bg-white">
      <div className="mx-auto max-w-[1280px] px-4 pt-8 pb-16 sm:px-6 lg:px-8 lg:pt-10">
        {/* Logged-in Greeting Header */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="w-full max-w-[680px]">
            <div className="flex items-center gap-4 sm:gap-5">
              {isAuthenticated && (
                <div
                  aria-hidden="true"
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#062044] text-2xl font-bold text-white shadow-sm sm:h-[72px] sm:w-[72px] sm:text-[26px]"
                >
                  {avatarLabel}
                </div>
              )}
              <div className="min-w-0">
                <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-[32px]">
                  {greeting}
                </h1>
                {!isAuthenticated && (
                  <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
                    Track enrolled courses, progress milestones, and jump back into your lessons.
                  </p>
                )}
              </div>
            </div>

            {/* Light-blue Recommendation Prompt Bar */}
            <div className="mt-5 flex flex-wrap items-center gap-2 rounded-xl bg-[#f1f5fb] px-4 py-3.5 text-sm text-slate-800 sm:px-5">
              <Sparkles className="h-4 w-4 shrink-0 fill-indigo-500/20 text-indigo-500" />
              <span>
                Need help? Tell me a little about yourself so I can make the best recommendations.
              </span>
              <Link
                to="/onboarding"
                id="my-learning-set-goal-link"
                className="font-semibold text-[#0056D2] transition hover:text-[#00419E] hover:underline"
              >
                Set your goal
              </Link>
            </div>
          </div>

          <div className="hidden md:block">
            <JourneyIllustration />
          </div>
        </div>

        {/* Underline Tabs */}
        <div
          role="tablist"
          aria-label="My learning sections"
          className="mt-10 flex items-center gap-7 border-b border-slate-200 sm:gap-8"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id
            const count =
              tab.id === 'in-progress'
                ? inProgressCourses.length
                : tab.id === 'completed'
                  ? completedCourses.length
                  : certificateCourses.length

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`my-learning-tab-${tab.id}`}
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`relative pb-3.5 text-[15px] whitespace-nowrap transition ${
                  isActive
                    ? 'font-bold text-slate-900'
                    : 'font-medium text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
                {count > 0 && (
                  <span
                    className={`ml-1.5 rounded-full px-1.5 py-0.5 text-xs ${
                      isActive
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {count}
                  </span>
                )}
                {isActive && (
                  <span className="absolute inset-x-0 bottom-[-1px] h-[3px] rounded-t-sm bg-slate-900" />
                )}
              </button>
            )
          })}
        </div>

        {/* Tab Content */}
        {tabCourses.length === 0 ? (
          <div className="mx-auto flex max-w-xl flex-col items-center py-14 text-center sm:py-20">
            <EmptyBookIllustration />
            <h2 className="mt-6 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-[32px]">
              {emptyCopy.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {emptyCopy.description}
            </p>
            <Link
              to="/courses"
              id="my-learning-browse-btn"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#0056D2] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#00419E]"
            >
              <Compass className="h-4 w-4" />
              Browse courses
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {tabCourses.map((course) => {
              const { completed, total, percentage } = getCourseProgress(course)
              const isComplete = percentage === 100
              const barGradient = accentBars[course.accent] || accentBars.blue

              if (activeTab === 'certificates') {
                return (
                  <article
                    key={course.slug}
                    id={`certificate-card-${course.slug}`}
                    className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div className="flex items-center justify-between bg-[#00255d] px-5 py-4 text-white">
                      <div className="flex items-center gap-2.5">
                        <Award className="h-5 w-5 text-amber-300" />
                        <span className="text-xs font-semibold tracking-wider uppercase text-blue-100">
                          Certificate Earned
                        </span>
                      </div>
                      <span className="text-xs font-medium text-blue-200">LearnNest</span>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-xs font-medium text-[#0056D2]">{course.provider}</p>
                      <h3 className="mt-1.5 font-display text-lg leading-snug font-bold text-slate-900">
                        {course.title}
                      </h3>
                      <p className="mt-2 text-xs text-slate-500">
                        Awarded to <strong className="text-slate-700">{user?.name || 'LearnNest Learner'}</strong>
                      </p>

                      <div className="mt-auto pt-5">
                        <Link
                          to={`/learn/${course.slug}`}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#0056D2] bg-white px-4 py-2.5 text-sm font-semibold text-[#0056D2] transition hover:bg-brand-50"
                        >
                          View Course
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </article>
                )
              }

              return (
                <article
                  key={course.slug}
                  id={`my-learning-card-${course.slug}`}
                  className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className={`h-2 w-full bg-gradient-to-r ${barGradient}`} />

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="truncate font-medium text-brand-600">
                        {course.provider}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 font-medium text-slate-600">
                        {course.level}
                      </span>
                    </div>

                    <Link
                      to={`/courses/${course.slug}`}
                      className="mt-2 font-display text-lg leading-snug font-bold text-slate-900 transition hover:text-[#0056D2]"
                    >
                      {course.title}
                    </Link>

                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-slate-500">
                      <Clock className="h-3.5 w-3.5" />
                      {course.duration}
                    </p>

                    <div className="mt-5 pt-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-800">
                          {isComplete ? (
                            <span className="inline-flex items-center gap-1 text-emerald-700">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Completed
                            </span>
                          ) : (
                            `${percentage}% complete`
                          )}
                        </span>
                        <span className="text-slate-500">
                          {completed} / {total} lessons
                        </span>
                      </div>

                      <div
                        className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100"
                        role="progressbar"
                        aria-valuenow={percentage}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${course.title} progress`}
                      >
                        <div
                          className={`h-full rounded-full transition-all duration-300 ease-out ${
                            isComplete ? 'bg-emerald-600' : 'bg-[#0056D2]'
                          }`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-auto pt-5">
                      <Link
                        to={`/learn/${course.slug}`}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0056D2] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#00419E]"
                      >
                        {isComplete ? 'Review Course' : 'Continue Learning'}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
