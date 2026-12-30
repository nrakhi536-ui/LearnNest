import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import heroLearner from '../assets/hero-learner.jpg'
import CourseCard from '../components/CourseCard'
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

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  )

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)')
    const updateMatch = () => setIsDesktop(mediaQuery.matches)
    updateMatch()
    mediaQuery.addEventListener('change', updateMatch)
    return () => mediaQuery.removeEventListener('change', updateMatch)
  }, [])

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
                <article
                  className="relative flex min-h-[290px] w-full shrink-0 flex-col justify-between overflow-hidden rounded-[20px] bg-gradient-to-br from-[#0a56d4] via-[#1b6ce5] to-[#5e97f6] text-white shadow-sm sm:min-h-[310px] sm:justify-center sm:px-10 sm:py-8 lg:w-[46%] lg:px-10"
                >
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
              <article
                className="relative flex min-h-[290px] w-full shrink-0 flex-col justify-between overflow-hidden rounded-[20px] bg-[#eef2f8] text-slate-900 shadow-sm sm:min-h-[310px] sm:flex-row sm:items-stretch lg:w-[46%]"
              >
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
              <article
                className="relative flex min-h-[290px] w-full shrink-0 flex-col justify-center overflow-hidden rounded-[20px] bg-gradient-to-br from-[#0b0e14] via-[#121c2d] to-[#002d72] px-6 py-8 text-white shadow-sm sm:min-h-[310px] sm:px-10 lg:w-[46%]"
              >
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

      {/* Featured Courses Section */}
      <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              New and popular
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Loaded directly from{' '}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
                src/data/courses.json
              </code>
              .
            </p>
          </div>
          <Link
            to="/courses"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0056D2] transition hover:text-[#00419E]"
          >
            View all courses
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>
    </div>
  )
}
