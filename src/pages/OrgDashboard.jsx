import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  Clock,
  MailPlus,
  ShieldCheck,
  TrendingUp,
  UserPlus,
  Users,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLearning } from '../context/LearningContext'
import courses from '../data/courses.json'

function computeOrgInitials(orgName) {
  const clean = (orgName || 'OR')
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
  const base = clean.split('.')[0] || clean
  const parts = base.split(/[\s_-]+/).filter(Boolean)
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
  }
  return base.slice(0, 2).toUpperCase()
}

const SPONSORED_TRACKS = [
  {
    id: 'data-analytics',
    title: 'Data Analytics Essentials',
    category: 'Data Science',
    description:
      'Build practical skills in Python, SQL, and dashboard reporting for data-driven decisions.',
    slug: 'python-for-data-science',
    modules: '4 courses • 18 hrs',
    defaultProgress: 65,
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps Fundamentals',
    category: 'Cloud & DevOps',
    description:
      'Master modern cloud architecture, CI/CD pipelines, containers, and reliable deployments.',
    slug: 'cloud-engineering-essentials',
    modules: '3 courses • 14 hrs',
    defaultProgress: 40,
  },
  {
    id: 'ai-productivity',
    title: 'AI Productivity for Teams',
    category: 'AI & Machine Learning',
    description:
      'Apply generative AI workflows and intelligent agents to accelerate everyday team output.',
    slug: 'building-ai-agents-workflows',
    modules: '3 courses • 10 hrs',
    defaultProgress: 80,
  },
  {
    id: 'project-management',
    title: 'Applied Project Management',
    category: 'Business',
    description:
      'Plan milestones, align stakeholders, and deliver cross-functional projects with confidence.',
    slug: 'applied-project-management',
    modules: '4 courses • 16 hrs',
    defaultProgress: 20,
  },
]

export default function OrgDashboard() {
  const { user, isAuthenticated, openAuthModal } = useAuth()
  const { enrolledSlugs, getCourseProgress } = useLearning()

  const [inviteEmail, setInviteEmail] = useState('')
  const [inviteError, setInviteError] = useState('')
  const [pendingInvites, setPendingInvites] = useState(12)
  const [toastMessage, setToastMessage] = useState('')
  const toastTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current)
      }
    }
  }, [])

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-[calc(100vh-12rem)] bg-[#f5f7fb] px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#eef4fc] text-[#0056D2]">
            <Building2 className="h-7 w-7" />
          </div>
          <h1 className="mt-5 font-display text-2xl font-bold tracking-tight text-slate-900">
            Sign in with your organization
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Access your organization&apos;s SSO-verified learning workspace, sponsored tracks,
            and progress analytics.
          </p>
          <button
            type="button"
            id="org-dashboard-login-btn"
            onClick={() => openAuthModal()}
            className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-[#0056D2] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#00419E]"
          >
            Sign In
          </button>
        </div>
      </div>
    )
  }

  const organizationName =
    user.organizationName ||
    (user.email.includes('@') ? user.email.split('@')[1] : 'Your Organization')
  const orgInitials = computeOrgInitials(organizationName)
  const isOrgVerified = user.accountType === 'organization' && user.ssoVerified
  const isOrgAdmin = user.accountType === 'organization' && user.orgRole === 'admin'

  const enrolledCourses = enrolledSlugs
    .map((slug) => courses.find((course) => course.slug === slug))
    .filter(Boolean)

  const certificatesEarned = Math.max(
    2,
    enrolledCourses.filter((course) => getCourseProgress(course).percentage === 100).length
  )

  const tracksWithProgress = SPONSORED_TRACKS.map((track) => {
    const matchedCourse = courses.find((course) => course.slug === track.slug)
    const liveProgress = matchedCourse ? getCourseProgress(matchedCourse).percentage : 0
    return {
      ...track,
      targetTo: matchedCourse ? `/learn/${matchedCourse.slug}` : '/courses',
      progress: liveProgress > 0 ? liveProgress : track.defaultProgress,
    }
  })

  const handleInviteSubmit = (event) => {
    event.preventDefault()
    const trimmed = inviteEmail.trim()
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setInviteError('Please enter a valid email address.')
      return
    }
    setInviteError('')
    setPendingInvites((prev) => prev + 1)
    setInviteEmail('')
    setToastMessage(`Invitation sent to ${trimmed}`)
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current)
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage('')
      toastTimerRef.current = null
    }, 3500)
  }

  return (
    <div className="min-h-[calc(100vh-12rem)] bg-[#f5f7fb] overflow-x-hidden">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {/* Organization Hero Banner */}
        <section
          aria-label="Organization overview"
          className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="pointer-events-none absolute top-0 right-0 h-40 w-40 translate-x-10 -translate-y-10 rounded-full bg-[#eef4fc] opacity-80" />
          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-start gap-4 sm:items-center sm:gap-5">
              <div
                aria-hidden="true"
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#0056D2] font-display text-2xl font-bold tracking-tight text-white shadow-sm sm:h-[72px] sm:w-[72px]"
              >
                {orgInitials}
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="truncate font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    {organizationName}
                  </h1>
                  {(isOrgVerified || user.accountType === 'organization') && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Verified via SSO
                    </span>
                  )}
                  {isOrgAdmin && (
                    <span className="inline-flex shrink-0 items-center rounded-full bg-[#eef4fc] px-2.5 py-1 text-xs font-semibold text-[#0056D2] ring-1 ring-[#d9e7fa]">
                      Org Admin
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                  Sponsored learning programs provided by{' '}
                  <span className="font-semibold text-slate-800">{organizationName}</span>
                </p>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              <Link
                to="/courses"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0056D2] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#00419E]"
              >
                Browse Catalog
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Quick Stats Strip */}
        <section
          aria-label="Quick learning statistics"
          className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3"
        >
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3.5">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#eef4fc] text-[#0056D2]">
                <BookOpen className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">Assigned Courses</p>
                <p className="font-display text-2xl font-bold text-slate-900">
                  {SPONSORED_TRACKS.length}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3.5">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Clock className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">Hours Learned</p>
                <p className="font-display text-2xl font-bold text-slate-900">34.5</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3.5">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <Award className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">Certificates Earned</p>
                <p className="font-display text-2xl font-bold text-slate-900">
                  {certificatesEarned}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Assigned Learning Paths & Skills Tracks */}
        <section className="mt-8" aria-labelledby="assigned-tracks-heading">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="assigned-tracks-heading"
                className="font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl"
              >
                Assigned Learning Paths &amp; Skills Tracks
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Curated tracks sponsored for your role and team goals.
              </p>
            </div>
            <Link
              to="/courses"
              className="text-sm font-semibold text-[#0056D2] hover:text-[#00419E] hover:underline"
            >
              View all courses
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
            {tracksWithProgress.map((track) => (
              <article
                key={track.id}
                className="flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-[#0056D2]/40 hover:shadow-md sm:p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full bg-[#eef4fc] px-2.5 py-0.5 text-xs font-semibold text-[#0056D2]">
                      {track.category}
                    </span>
                    <span className="text-xs font-medium text-slate-500">{track.modules}</span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold text-slate-900">
                    {track.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {track.description}
                  </p>
                </div>

                <div className="mt-5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-600">Track progress</span>
                    <span className="text-[#0056D2]">{track.progress}%</span>
                  </div>
                  <div
                    role="progressbar"
                    aria-valuenow={track.progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${track.title} progress`}
                    className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100"
                  >
                    <div
                      className="h-full rounded-full bg-[#0056D2] transition-all duration-300"
                      style={{ width: `${track.progress}%` }}
                    />
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <Link
                      to={track.targetTo}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0056D2] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#00419E]"
                    >
                      Continue Learning
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Admin Preview Panel */}
        {isOrgAdmin && (
          <section
            aria-labelledby="admin-preview-heading"
            className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#eef4fc] px-2.5 py-0.5 text-xs font-semibold text-[#0056D2]">
                  <Users className="h-3.5 w-3.5" />
                  Admin Preview
                </div>
                <h2
                  id="admin-preview-heading"
                  className="mt-2 font-display text-xl font-bold tracking-tight text-slate-900"
                >
                  Team Overview &amp; Invitations
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Monitor learner engagement across {organizationName} and invite new members.
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-[#f5f7fb] p-4">
                <div className="flex items-center gap-2.5 text-slate-600">
                  <Users className="h-4 w-4 text-[#0056D2]" />
                  <span className="text-xs font-semibold">Active Learners</span>
                </div>
                <p className="mt-2 font-display text-2xl font-bold text-slate-900">148</p>
                <p className="mt-0.5 text-xs text-emerald-700">+14% this month</p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-[#f5f7fb] p-4">
                <div className="flex items-center gap-2.5 text-slate-600">
                  <TrendingUp className="h-4 w-4 text-[#0056D2]" />
                  <span className="text-xs font-semibold">Average Completion Rate</span>
                </div>
                <p className="mt-2 font-display text-2xl font-bold text-slate-900">76%</p>
                <p className="mt-0.5 text-xs text-slate-500">Across 4 active tracks</p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-[#f5f7fb] p-4">
                <div className="flex items-center gap-2.5 text-slate-600">
                  <MailPlus className="h-4 w-4 text-[#0056D2]" />
                  <span className="text-xs font-semibold">Pending Invites</span>
                </div>
                <p className="mt-2 font-display text-2xl font-bold text-slate-900">
                  {pendingInvites}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">Awaiting SSO activation</p>
              </div>
            </div>

            <form
              onSubmit={handleInviteSubmit}
              className="mt-6 border-t border-slate-200 pt-6"
              noValidate
            >
              <label
                htmlFor="org-invite-email"
                className="block text-sm font-semibold text-slate-900"
              >
                Invite Member
              </label>
              <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-start">
                <div className="min-w-0 flex-1">
                  <input
                    id="org-invite-email"
                    type="email"
                    value={inviteEmail}
                    onChange={(event) => {
                      setInviteEmail(event.target.value)
                      if (inviteError) setInviteError('')
                    }}
                    placeholder={`colleague@${organizationName}`}
                    className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-500 transition outline-none focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                  />
                  {inviteError && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{inviteError}</p>
                  )}
                </div>
                <button
                  type="submit"
                  id="org-invite-submit"
                  className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0056D2] px-5 text-sm font-semibold text-white transition hover:bg-[#00419E]"
                >
                  <UserPlus className="h-4 w-4" />
                  Send Invite
                </button>
              </div>
            </form>
          </section>
        )}
      </div>

      {/* Toast Confirmation */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-4 z-50 flex max-w-[calc(100vw-2rem)] items-center gap-2.5 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-lg"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span className="truncate">{toastMessage}</span>
        </div>
      )}
    </div>
  )
}
