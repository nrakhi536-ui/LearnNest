import { ArrowRight, Binoculars, Rocket, Shuffle, TrendingUp } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import logoMark from '../assets/learnnest-mark.svg'
import { useAuth } from '../context/AuthContext'

const GOAL_OPTIONS = [
  {
    id: 'start-career',
    label: 'Start my career',
    Icon: Rocket,
    artwork: (
      <svg
        viewBox="0 0 180 140"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path d="M0 0h128C110 38 72 56 0 46V0Z" fill="#ffffff" />
        <path
          d="M150 0C132 52 94 74 0 64"
          fill="none"
          stroke="#4d8df0"
          strokeWidth="1.5"
          strokeOpacity="0.65"
        />
        <path
          d="M174 0C156 64 114 96 0 82"
          fill="none"
          stroke="#1a6ce8"
          strokeWidth="1.5"
          strokeOpacity="0.4"
        />
      </svg>
    ),
  },
  {
    id: 'change-career',
    label: 'Change my career',
    Icon: Shuffle,
    artwork: (
      <svg
        viewBox="0 0 180 140"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path d="M0 140h136C96 106 54 96 0 98v42Z" fill="#ffffff" />
        <path
          d="M0 84c66-2 118 14 156 56"
          fill="none"
          stroke="#80b3f8"
          strokeWidth="1.5"
          strokeOpacity="0.7"
        />
        <path
          d="M18 140C42 82 92 38 180 18"
          fill="none"
          stroke="#00419e"
          strokeWidth="1.5"
          strokeOpacity="0.45"
        />
      </svg>
    ),
  },
  {
    id: 'grow-role',
    label: 'Grow in my current role',
    Icon: TrendingUp,
    artwork: (
      <svg
        viewBox="0 0 180 140"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path d="M18 0h162v38C128 18 68 38 18 0Z" fill="#ffffff" />
        <path
          d="M0 108c54 0 108 12 154 32"
          fill="none"
          stroke="#00419e"
          strokeWidth="1.5"
          strokeOpacity="0.45"
        />
        <path
          d="M0 18c42 26 98 30 180 28"
          fill="none"
          stroke="#4d8df0"
          strokeWidth="1.5"
          strokeOpacity="0.6"
        />
      </svg>
    ),
  },
  {
    id: 'explore-topics',
    label: 'Explore topics outside of work',
    Icon: Binoculars,
    artwork: (
      <svg
        viewBox="0 0 180 140"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path d="M180 0v140h-46c-12-48-2-104 46-140Z" fill="#ffffff" />
        <path
          d="M148 0c-38 42-48 92-36 140"
          fill="none"
          stroke="#00419e"
          strokeWidth="1.5"
          strokeOpacity="0.45"
        />
        <path
          d="M122 0C86 48 76 96 86 140"
          fill="none"
          stroke="#00419e"
          strokeWidth="1.5"
          strokeOpacity="0.3"
        />
      </svg>
    ),
  },
]

export default function Onboarding() {
  const { user, completeOnboarding, skipOnboarding } = useAuth()
  const navigate = useNavigate()
  const [selectedGoal, setSelectedGoal] = useState(user?.selectedGoal || null)

  const displayName = user?.name || 'Learner'

  const handleExit = () => {
    skipOnboarding()
    navigate('/')
  }

  const handleNext = () => {
    if (!selectedGoal) return
    completeOnboarding(selectedGoal)
    navigate('/')
  }

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-white text-slate-900">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 flex h-[68px] w-full items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-8">
        <Link
          to="/"
          onClick={skipOnboarding}
          className="flex items-center gap-2 focus:outline-none"
        >
          <img src={logoMark} alt="LearnNest" className="h-7 w-7 sm:h-8 sm:w-8" />
          <span className="font-display text-[22px] font-extrabold tracking-tight text-[#0056D2] sm:text-[24px]">
            learnnest
          </span>
        </Link>

        <button
          type="button"
          id="onboarding-exit-button"
          onClick={handleExit}
          className="rounded-md px-3 py-2 text-sm font-semibold text-[#0056D2] transition hover:bg-brand-50 hover:text-[#00419E]"
        >
          Exit
        </button>
      </header>

      {/* Main Centered Content */}
      <main className="mx-auto flex w-full max-w-[920px] flex-1 flex-col items-center justify-center px-4 py-10 sm:px-6 sm:py-14">
        <h1 className="text-center font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-[36px]">
          Hello {displayName}!
        </h1>
        <p className="mt-4 max-w-[660px] text-center font-display text-lg leading-snug font-semibold text-slate-900 sm:text-[22px]">
          Tell me a little about yourself so I can make the best recommendations. First,
          what&apos;s your goal?
        </p>

        {/* 4 Goal Cards */}
        <div
          role="radiogroup"
          aria-label="Choose your learning goal"
          className="mt-9 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4"
        >
          {GOAL_OPTIONS.map(({ id, label, Icon, artwork }) => {
            const isSelected = selectedGoal === label
            return (
              <button
                key={id}
                type="button"
                id={`onboarding-goal-${id}`}
                role="radio"
                aria-checked={isSelected}
                onClick={() => setSelectedGoal(label)}
                className={`group flex flex-col overflow-hidden rounded-xl border bg-white p-1.5 text-center transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0056D2] focus-visible:ring-offset-2 ${
                  isSelected
                    ? 'border-[#0056D2] shadow-[0_6px_20px_rgba(0,86,210,0.16)] ring-2 ring-[#0056D2]/25'
                    : 'border-slate-300 hover:border-[#0056D2]/70 hover:shadow-md'
                }`}
              >
                <div className="relative flex h-[140px] w-full items-center justify-center overflow-hidden rounded-lg bg-[#0056D2] sm:h-[148px]">
                  {artwork}
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center text-white transition-transform duration-200 group-hover:scale-105">
                    <Icon className="h-9 w-9" strokeWidth={1.9} />
                  </div>
                </div>
                <div className="flex min-h-[72px] flex-1 items-center justify-center px-3 py-4">
                  <span
                    className={`text-[14px] leading-snug font-medium ${
                      isSelected ? 'font-semibold text-[#0056D2]' : 'text-slate-900'
                    }`}
                  >
                    {label}
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      </main>

      {/* Bottom Sticky Action Bar */}
      <footer className="sticky bottom-0 z-20 border-t border-slate-200 bg-white px-4 py-4">
        <div className="mx-auto flex max-w-[920px] items-center justify-center">
          <button
            type="button"
            id="onboarding-next-button"
            disabled={!selectedGoal}
            onClick={handleNext}
            className={`inline-flex h-11 min-w-[112px] items-center justify-center gap-2 rounded-md px-5 text-sm font-semibold transition ${
              selectedGoal
                ? 'cursor-pointer bg-[#0056D2] text-white shadow-sm hover:bg-[#00419E]'
                : 'cursor-not-allowed bg-[#a7b2c3] text-white/95'
            }`}
          >
            Next
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </footer>
    </div>
  )
}
