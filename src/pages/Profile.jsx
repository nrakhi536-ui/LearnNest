import {
  Award,
  BookOpen,
  Building2,
  Check,
  CheckCircle2,
  Edit3,
  LogOut,
  Mail,
  ShieldCheck,
  Sparkles,
  User,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLearning } from '../context/LearningContext'
import courses from '../data/courses.json'

const PREFS_STORAGE_KEY = 'learnnest_notif_prefs_v1'

const DEFAULT_PREFS = {
  courseReminders: true,
  weeklyRecommendations: true,
  certificateAlerts: true,
}

function loadPrefs() {
  if (typeof window === 'undefined') return DEFAULT_PREFS
  try {
    const raw = window.localStorage.getItem(PREFS_STORAGE_KEY)
    if (!raw) return DEFAULT_PREFS
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return DEFAULT_PREFS
    return {
      courseReminders:
        typeof parsed.courseReminders === 'boolean'
          ? parsed.courseReminders
          : DEFAULT_PREFS.courseReminders,
      weeklyRecommendations:
        typeof parsed.weeklyRecommendations === 'boolean'
          ? parsed.weeklyRecommendations
          : DEFAULT_PREFS.weeklyRecommendations,
      certificateAlerts:
        typeof parsed.certificateAlerts === 'boolean'
          ? parsed.certificateAlerts
          : DEFAULT_PREFS.certificateAlerts,
    }
  } catch {
    return DEFAULT_PREFS
  }
}

const NOTIFICATION_ITEMS = [
  {
    key: 'courseReminders',
    title: 'Course reminders & deadlines',
    description: 'Get gentle nudges when lessons or milestone goals are coming up.',
  },
  {
    key: 'weeklyRecommendations',
    title: 'Weekly recommendations',
    description: 'Receive curated courses tailored to your saved learning goal.',
  },
  {
    key: 'certificateAlerts',
    title: 'Certificates & achievements',
    description: 'Be notified when you complete a course or unlock a new certificate.',
  },
]

function NotificationToggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0056D2] focus-visible:ring-offset-2 ${
        checked ? 'bg-[#0056D2]' : 'bg-slate-300'
      }`}
    >
      <span
        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition duration-200 ease-in-out ${
          checked ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  )
}

export default function Profile() {
  const { user, isAuthenticated, openAuthModal, updateProfile, updateRecoveryEmail, logout } =
    useAuth()
  const { enrolledSlugs, completedLessonIds, getCourseProgress } = useLearning()
  const navigate = useNavigate()

  const [isEditing, setIsEditing] = useState(false)
  const [nameInput, setNameInput] = useState('')
  const [orgInput, setOrgInput] = useState('')
  const [saveNotice, setSaveNotice] = useState(false)
  const [recoveryEmailDraft, setRecoveryEmailDraft] = useState(null)
  const [recoveryError, setRecoveryError] = useState('')
  const [recoverySaved, setRecoverySaved] = useState(false)
  const [prefs, setPrefs] = useState(loadPrefs)

  const recoveryEmailInput = recoveryEmailDraft ?? user?.recoveryEmail ?? ''

  useEffect(() => {
    try {
      window.localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs))
    } catch {
      // Ignore storage errors gracefully
    }
  }, [prefs])

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-[calc(100vh-12rem)] bg-[#f5f7fb] px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#eef4fc] text-[#0056D2]">
            <User className="h-7 w-7" />
          </div>
          <h1 className="mt-5 font-display text-2xl font-bold tracking-tight text-slate-900">
            Sign in to view your profile
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Manage your LearnNest account details, track your learning stats, and customize your
            notification preferences.
          </p>
          <button
            type="button"
            id="profile-login-btn"
            onClick={() => openAuthModal()}
            className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-[#0056D2] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#00419E]"
          >
            Log In
          </button>
        </div>
      </div>
    )
  }

  const isOrgAccount = user.accountType === 'organization'
  const orgDomain =
    user.organizationName ||
    (user.email.includes('@') ? user.email.split('@')[1] : 'Organization')

  const enrolledCourses = enrolledSlugs
    .map((slug) => courses.find((course) => course.slug === slug))
    .filter(Boolean)

  const certificatesEarned = enrolledCourses.filter(
    (course) => getCourseProgress(course).percentage === 100
  ).length

  const startEditing = () => {
    setNameInput(user.name || '')
    setOrgInput(user.organizationName || '')
    setSaveNotice(false)
    setIsEditing(true)
  }

  const handleSave = (event) => {
    event.preventDefault()
    if (!nameInput.trim()) return
    updateProfile({
      name: nameInput,
      organizationName: isOrgAccount ? orgInput : undefined,
    })
    setIsEditing(false)
    setSaveNotice(true)
    window.setTimeout(() => setSaveNotice(false), 3000)
  }

  const handleRecoverySave = (event) => {
    event.preventDefault()
    const trimmed = recoveryEmailInput.trim()
    if (trimmed && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setRecoveryError('Please enter a valid recovery email address.')
      setRecoverySaved(false)
      return
    }
    setRecoveryError('')
    updateRecoveryEmail(trimmed)
    setRecoverySaved(true)
    window.setTimeout(() => setRecoverySaved(false), 3000)
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="min-h-[calc(100vh-12rem)] bg-[#f5f7fb]">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Profile &amp; Settings
          </h1>
          {saveNotice && (
            <span
              role="status"
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200"
            >
              <Check className="h-3.5 w-3.5" />
              Profile updated
            </span>
          )}
        </div>

        {/* Profile Header Card */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4 sm:gap-5">
              <div
                aria-hidden="true"
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#062044] text-xl font-bold text-white shadow-sm sm:h-20 sm:w-20 sm:text-2xl"
              >
                {user.initials}
              </div>

              <div className="min-w-0">
                <h2 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
                  {user.name}
                </h2>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-slate-600">
                  <span className="inline-flex min-w-0 items-center gap-1.5">
                    <Mail className="h-4 w-4 shrink-0 text-slate-400" />
                    <span className="truncate">{user.email}</span>
                  </span>
                  {isOrgAccount && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
                      <ShieldCheck className="h-3 w-3" />
                      Verified via SSO
                    </span>
                  )}
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                      isOrgAccount
                        ? 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200'
                        : 'bg-[#eef4fc] text-[#0056D2] ring-1 ring-[#d9e7fa]'
                    }`}
                  >
                    {isOrgAccount ? (
                      <Building2 className="h-3.5 w-3.5" />
                    ) : (
                      <User className="h-3.5 w-3.5" />
                    )}
                    {isOrgAccount ? orgDomain : 'Individual'}
                  </span>

                  {user.selectedGoal ? (
                    <Link
                      to="/onboarding"
                      className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200 transition hover:bg-[#eef4fc] hover:text-[#0056D2]"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[#0056D2]" />
                      {user.selectedGoal}
                    </Link>
                  ) : (
                    <Link
                      to="/onboarding"
                      className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-slate-300 px-3 py-1 text-xs font-medium text-slate-600 transition hover:border-[#0056D2] hover:text-[#0056D2]"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Set learning goal
                    </Link>
                  )}
                </div>
              </div>
            </div>

            {!isEditing && (
              <button
                type="button"
                id="profile-edit-toggle"
                onClick={startEditing}
                className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-[#0056D2] hover:bg-[#eef4fc] hover:text-[#0056D2]"
              >
                <Edit3 className="h-4 w-4" />
                Edit Profile
              </button>
            )}
          </div>

          {/* Inline Edit Profile Form */}
          {isEditing && (
            <form
              onSubmit={handleSave}
              id="profile-edit-form"
              className="mt-6 border-t border-slate-200 pt-6"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="profile-name-input"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Full Name
                  </label>
                  <input
                    id="profile-name-input"
                    type="text"
                    required
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 outline-none transition focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                  />
                </div>

                {isOrgAccount && (
                  <div>
                    <label
                      htmlFor="profile-org-input"
                      className="block text-sm font-medium text-slate-700"
                    >
                      Organization Name
                    </label>
                    <input
                      id="profile-org-input"
                      type="text"
                      value={orgInput}
                      onChange={(e) => setOrgInput(e.target.value)}
                      placeholder="e.g. Acme Learning"
                      className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 outline-none transition focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                    />
                  </div>
                )}
              </div>

              <div className="mt-5 flex items-center gap-3">
                <button
                  type="submit"
                  id="profile-save-btn"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0056D2] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#00419E]"
                >
                  <Check className="h-4 w-4" />
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  <X className="h-4 w-4" />
                  Cancel
                </button>
              </div>
            </form>
          )}
        </section>

        {/* Learning Summary Stats */}
        <section aria-label="Learning summary stats" className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#eef4fc] text-[#0056D2]">
                <BookOpen className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-medium text-slate-500">Enrolled Courses</p>
                <p className="font-display text-2xl font-bold text-slate-900">
                  {enrolledCourses.length}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-medium text-slate-500">Completed Lessons</p>
                <p className="font-display text-2xl font-bold text-slate-900">
                  {completedLessonIds.length}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <Award className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-medium text-slate-500">Certificates Earned</p>
                <p className="font-display text-2xl font-bold text-slate-900">
                  {certificatesEarned}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Organization & SSO Details */}
        {isOrgAccount && (
          <section
            aria-labelledby="profile-org-heading"
            className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2
                  id="profile-org-heading"
                  className="font-display text-lg font-bold text-slate-900"
                >
                  Organization &amp; SSO Security
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Manage your linked organization identity and personal recovery contact.
                </p>
              </div>
              {recoverySaved && (
                <span
                  role="status"
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200"
                >
                  <Check className="h-3.5 w-3.5" />
                  Recovery email saved
                </span>
              )}
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="profile-work-email-readonly"
                  className="block text-sm font-medium text-slate-700"
                >
                  Work Email
                </label>
                <div className="mt-1.5 flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5">
                  <span
                    id="profile-work-email-readonly"
                    className="min-w-0 flex-1 truncate text-sm text-slate-700"
                  >
                    {user.email}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
                    <ShieldCheck className="h-3 w-3" />
                    Verified via SSO
                  </span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="profile-org-name-readonly"
                  className="block text-sm font-medium text-slate-700"
                >
                  Organization Name
                </label>
                <div className="mt-1.5 flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5">
                  <Building2 className="h-4 w-4 shrink-0 text-slate-400" />
                  <span
                    id="profile-org-name-readonly"
                    className="truncate text-sm font-medium text-slate-800"
                  >
                    {orgDomain}
                  </span>
                </div>
              </div>
            </div>

            <form
              onSubmit={handleRecoverySave}
              className="mt-5 border-t border-slate-100 pt-5"
              noValidate
            >
              <label
                htmlFor="profile-recovery-email-input"
                className="block text-sm font-medium text-slate-700"
              >
                Personal Recovery Email
              </label>
              <p className="mt-0.5 text-xs text-slate-500">
                Keep access to your certificates and learning history if you leave your
                organization.
              </p>
              <div className="mt-2.5 flex flex-col gap-3 sm:flex-row sm:items-start">
                <div className="min-w-0 flex-1">
                  <input
                    id="profile-recovery-email-input"
                    type="email"
                    value={recoveryEmailInput}
                    onChange={(event) => {
                      setRecoveryEmailDraft(event.target.value)
                      if (recoveryError) setRecoveryError('')
                      if (recoverySaved) setRecoverySaved(false)
                    }}
                    placeholder="you@personal-email.com"
                    className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-500 transition outline-none focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                  />
                  {recoveryError && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{recoveryError}</p>
                  )}
                </div>
                <button
                  type="submit"
                  id="profile-recovery-email-save"
                  className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0056D2] px-5 text-sm font-semibold text-white transition hover:bg-[#00419E]"
                >
                  <Check className="h-4 w-4" />
                  Save
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Account Settings */}
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Account Settings
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Choose which email notifications you&apos;d like to receive from LearnNest.
          </p>

          <div className="mt-5 divide-y divide-slate-100">
            {NOTIFICATION_ITEMS.map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{item.description}</p>
                </div>
                <NotificationToggle
                  checked={prefs[item.key]}
                  label={item.title}
                  onChange={(value) =>
                    setPrefs((prev) => ({
                      ...prev,
                      [item.key]: value,
                    }))
                  }
                />
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-500">
              Signed in as <strong className="text-slate-700">{user.email}</strong>
            </p>
            <button
              type="button"
              id="profile-logout-btn"
              onClick={handleLogout}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
            >
              <LogOut className="h-4 w-4" />
              Log Out
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}
