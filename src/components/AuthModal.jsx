import { Loader2, ShieldCheck, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function normalizeDomain(input) {
  const cleaned = input
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .split('/')[0]
    .trim()
  return cleaned
}

function isValidDomain(input) {
  const domain = normalizeDomain(input)
  if (!domain) return false
  return /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/.test(
    domain
  )
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29A7.18 7.18 0 0 1 4.89 12c0-.8.14-1.57.38-2.29V6.62H1.29A11.99 11.99 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l3.98-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96Z"
      />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
      <rect width="24" height="24" rx="4" fill="#1877F2" />
      <path
        fill="#FFFFFF"
        d="M15.96 15.56 16.5 12h-3.42V9.69c0-.97.48-1.92 2-1.92H16.6V4.74S15.2 4.5 13.86 4.5c-2.8 0-4.63 1.7-4.63 4.77V12H6.12v3.56h3.11v8.44h3.85v-8.44h2.88Z"
      />
    </svg>
  )
}

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-slate-900" aria-hidden="true">
      <path
        fill="currentColor"
        d="M16.36 12.66c.02 2.21 1.94 2.94 1.96 2.95-.02.05-.31 1.05-1.01 2.08-.61.89-1.24 1.78-2.24 1.8-.98.02-1.29-.58-2.41-.58s-1.47.56-2.39.6c-.96.04-1.69-.96-2.3-1.85-1.25-1.81-2.21-5.11-.92-7.35.64-1.11 1.78-1.82 3.02-1.84.94-.02 1.83.63 2.41.63.57 0 1.65-.78 2.78-.67.47.02 1.8.19 2.65 1.44-.07.04-1.58.92-1.55 2.79ZM14.53 6.23c.51-.62.85-1.48.76-2.34-.73.03-1.62.49-2.14 1.1-.47.54-.88 1.41-.77 2.25.82.06 1.65-.41 2.15-1.01Z"
      />
    </svg>
  )
}

export default function AuthModal() {
  const { isAuthModalOpen, closeAuthModal, login, loginWithSSO } = useAuth()

  useEffect(() => {
    if (!isAuthModalOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeAuthModal()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isAuthModalOpen, closeAuthModal])

  if (!isAuthModalOpen) return null

  return (
    <AuthModalContent
      closeAuthModal={closeAuthModal}
      login={login}
      loginWithSSO={loginWithSSO}
    />
  )
}

function AuthModalContent({ closeAuthModal, login, loginWithSSO }) {
  const navigate = useNavigate()
  const [view, setView] = useState('main') // 'main' | 'organization'
  const [mainStep, setMainStep] = useState('email') // 'email' | 'credentials'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [emailError, setEmailError] = useState('')
  const [orgInput, setOrgInput] = useState('')
  const [showOrgHelp, setShowOrgHelp] = useState(false)
  const [orgStep, setOrgStep] = useState('url') // 'url' | 'redirecting' | 'verified'
  const [orgEmail, setOrgEmail] = useState('')
  const [orgFullName, setOrgFullName] = useState('')
  const [orgEmailError, setOrgEmailError] = useState('')
  const [orgIsAdmin, setOrgIsAdmin] = useState(false)
  const redirectTimerRef = useRef(null)

  const normalizedOrgDomain = normalizeDomain(orgInput)
  const orgValid = isValidDomain(orgInput)

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        window.clearTimeout(redirectTimerRef.current)
      }
    }
  }, [])

  const clearRedirectTimer = () => {
    if (redirectTimerRef.current) {
      window.clearTimeout(redirectTimerRef.current)
      redirectTimerRef.current = null
    }
  }

  const resetOrgFlow = () => {
    clearRedirectTimer()
    setOrgStep('url')
    setOrgEmailError('')
    setOrgIsAdmin(false)
  }

  const handleEmailContinue = (event) => {
    event.preventDefault()
    const trimmed = email.trim()
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Please enter a valid email address.')
      return
    }
    setEmailError('')
    setMainStep('credentials')
  }

  const handleCredentialsSubmit = (event) => {
    event.preventDefault()
    if (!password.trim()) return
    login({
      name: fullName.trim() || undefined,
      email: email.trim(),
      accountType: 'individual',
    })
    navigate('/onboarding')
  }

  const handleSSOClick = (provider) => {
    loginWithSSO(provider)
    navigate('/onboarding')
  }

  const handleOrgSubmit = (event) => {
    event.preventDefault()
    if (!orgValid) return
    const domain = normalizedOrgDomain
    clearRedirectTimer()
    setOrgStep('redirecting')
    setOrgEmail(`member@${domain}`)
    setOrgEmailError('')
    redirectTimerRef.current = window.setTimeout(() => {
      setOrgStep('verified')
      redirectTimerRef.current = null
    }, 1000)
  }

  const handleOrgVerifiedSubmit = (event) => {
    event.preventDefault()
    const trimmedEmail = orgEmail.trim()
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setOrgEmailError('Please enter a valid work email address.')
      return
    }
    setOrgEmailError('')
    const labelPart = normalizedOrgDomain.split('.')[0] || 'org'
    const orgDisplay = labelPart.charAt(0).toUpperCase() + labelPart.slice(1)
    login({
      name: orgFullName.trim() || `${orgDisplay} Learner`,
      email: trimmedEmail,
      accountType: 'organization',
      organizationName: normalizedOrgDomain,
      ssoVerified: true,
      orgRole: orgIsAdmin ? 'admin' : 'learner',
      activeWorkspace: 'organization',
    })
    navigate('/org-dashboard')
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-heading"
      onClick={closeAuthModal}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-[1px]"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative max-h-[calc(100vh-2rem)] w-full max-w-[420px] overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
      >
        <button
          type="button"
          id="auth-modal-close"
          aria-label="Close modal"
          onClick={closeAuthModal}
          className="absolute top-4 right-4 rounded-full p-1.5 text-slate-700 transition hover:bg-slate-100 hover:text-slate-950"
        >
          <X className="h-5 w-5" />
        </button>

        {view === 'main' ? (
          <div>
            <h2
              id="auth-modal-heading"
              className="pr-8 font-display text-[26px] leading-tight font-bold tracking-tight text-slate-900"
            >
              Log in or create account
            </h2>
            <p className="mt-2 text-[14px] leading-snug text-slate-600">
              Learn on your own time from top universities and businesses.
            </p>

            {mainStep === 'email' ? (
              <form onSubmit={handleEmailContinue} className="mt-5" noValidate>
                <label
                  htmlFor="auth-email-input"
                  className="mb-1.5 block text-sm font-semibold text-slate-900"
                >
                  Email <span className="text-red-600">*</span>
                </label>
                <input
                  id="auth-email-input"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    if (emailError) setEmailError('')
                  }}
                  placeholder="name@email.com"
                  className="w-full rounded-lg border border-slate-400/70 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-500 transition outline-none focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                />
                {emailError && (
                  <p className="mt-1.5 text-xs font-medium text-red-600">
                    {emailError}
                  </p>
                )}

                <button
                  type="submit"
                  id="auth-email-continue"
                  className="mt-4 w-full rounded-lg bg-[#0056D2] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#00419E]"
                >
                  Continue
                </button>
              </form>
            ) : (
              <form onSubmit={handleCredentialsSubmit} className="mt-5 space-y-3.5">
                <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700">
                  <span className="truncate font-medium">{email.trim()}</span>
                  <button
                    type="button"
                    onClick={() => setMainStep('email')}
                    className="shrink-0 font-semibold text-[#0056D2] underline hover:text-[#00419E]"
                  >
                    Change
                  </button>
                </div>

                <div>
                  <label
                    htmlFor="auth-password-input"
                    className="mb-1.5 block text-sm font-semibold text-slate-900"
                  >
                    Password <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="auth-password-input"
                    type="password"
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded-lg border border-slate-400/70 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-500 transition outline-none focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="auth-fullname-input"
                    className="mb-1.5 block text-sm font-semibold text-slate-900"
                  >
                    Full Name{' '}
                    <span className="text-xs font-normal text-slate-500">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="auth-fullname-input"
                    type="text"
                    autoComplete="name"
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                    placeholder="Enter your full name"
                    className="w-full rounded-lg border border-slate-400/70 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-500 transition outline-none focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                  />
                </div>

                <button
                  type="submit"
                  id="auth-credentials-submit"
                  className="w-full rounded-lg bg-[#0056D2] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#00419E]"
                >
                  Continue
                </button>
              </form>
            )}

            {/* Divider */}
            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-slate-200" />
              <span className="text-xs font-medium text-slate-500">or</span>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            {/* SSO Buttons */}
            <div className="space-y-3">
              <button
                type="button"
                id="auth-sso-google"
                onClick={() => handleSSOClick('Google')}
                className="relative flex w-full items-center justify-center rounded-lg border border-slate-400/70 bg-white px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50"
              >
                <span className="absolute left-4 flex items-center">
                  <GoogleIcon />
                </span>
                Continue with Google
              </button>

              <button
                type="button"
                id="auth-sso-facebook"
                onClick={() => handleSSOClick('Facebook')}
                className="relative flex w-full items-center justify-center rounded-lg border border-slate-400/70 bg-white px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50"
              >
                <span className="absolute left-4 flex items-center">
                  <FacebookIcon />
                </span>
                Continue with Facebook
              </button>

              <button
                type="button"
                id="auth-sso-apple"
                onClick={() => handleSSOClick('Apple')}
                className="relative flex w-full items-center justify-center rounded-lg border border-slate-400/70 bg-white px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50"
              >
                <span className="absolute left-4 flex items-center">
                  <AppleIcon />
                </span>
                Continue with Apple
              </button>
            </div>

            {/* Organization Link */}
            <div className="mt-5">
              <button
                type="button"
                id="auth-open-org-view"
                onClick={() => {
                  setShowOrgHelp(false)
                  resetOrgFlow()
                  setView('organization')
                }}
                className="text-sm font-medium text-[#0056D2] underline underline-offset-2 transition hover:text-[#00419E]"
              >
                Sign up with your organization
              </button>
            </div>

            {/* Footer Legal Text */}
            <div className="mt-4 space-y-3 text-xs leading-relaxed text-slate-600">
              <p>
                I accept LearnNest&apos;s{' '}
                <a
                  href="#terms"
                  onClick={(event) => event.preventDefault()}
                  className="underline hover:text-slate-900"
                >
                  Terms of Use
                </a>{' '}
                and{' '}
                <a
                  href="#privacy"
                  onClick={(event) => event.preventDefault()}
                  className="underline hover:text-slate-900"
                >
                  Privacy Notice
                </a>
                . Having trouble logging in?{' '}
                <button
                  type="button"
                  id="auth-help-center-link"
                  onClick={() => {
                    closeAuthModal()
                    navigate('/help-center')
                  }}
                  className="underline hover:text-slate-900"
                >
                  Learner help center
                </button>
              </p>
              <p>
                This site is protected by reCAPTCHA Enterprise and the Google{' '}
                <a
                  href="#google-privacy"
                  onClick={(event) => event.preventDefault()}
                  className="underline hover:text-slate-900"
                >
                  Privacy Policy
                </a>{' '}
                and{' '}
                <a
                  href="#google-terms"
                  onClick={(event) => event.preventDefault()}
                  className="underline hover:text-slate-900"
                >
                  Terms of Service
                </a>{' '}
                apply.
              </p>
            </div>
          </div>
        ) : (
          <div>
            {orgStep === 'url' && (
              <>
                <h2
                  id="auth-modal-heading"
                  className="pr-8 font-display text-[26px] leading-tight font-bold tracking-tight text-slate-900"
                >
                  Sign up with your organization
                </h2>

                <form onSubmit={handleOrgSubmit} className="mt-5" noValidate>
                  <label
                    htmlFor="auth-org-url-input"
                    className="mb-2 block text-sm font-bold text-slate-900"
                  >
                    Enter Your Organization URL
                  </label>
                  <input
                    id="auth-org-url-input"
                    type="text"
                    autoComplete="organization"
                    value={orgInput}
                    onChange={(event) => setOrgInput(event.target.value)}
                    placeholder="(ex: company.com or company.org)"
                    className="w-full rounded-lg border border-slate-400/70 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-500 transition outline-none focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                  />

                  <div className="mt-2">
                    <button
                      type="button"
                      id="auth-org-help-toggle"
                      onClick={() => setShowOrgHelp((prev) => !prev)}
                      className="text-xs font-medium text-[#0056D2] underline underline-offset-2 transition hover:text-[#00419E]"
                    >
                      Help
                    </button>
                    {showOrgHelp && (
                      <p className="mt-2 rounded-lg border border-blue-100 bg-blue-50/70 px-3 py-2 text-xs leading-relaxed text-slate-700">
                        Enter your company, agency, or university email domain (for
                        example, <span className="font-semibold">nmcollege.edu</span>{' '}
                        or <span className="font-semibold">company.com</span>) to
                        continue with your organization account.
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    id="auth-org-continue"
                    disabled={!orgValid}
                    className={`mt-6 w-full rounded-lg px-4 py-3 text-sm font-bold text-white transition ${
                      orgValid
                        ? 'cursor-pointer bg-[#0056D2] hover:bg-[#00419E]'
                        : 'cursor-not-allowed bg-[#a9b3c1]'
                    }`}
                  >
                    Continue
                  </button>
                </form>

                <p className="mt-5 text-sm text-slate-800">
                  Back to{' '}
                  <button
                    type="button"
                    id="auth-back-to-signup"
                    onClick={() => {
                      resetOrgFlow()
                      setView('main')
                    }}
                    className="font-medium text-[#0056D2] underline underline-offset-2 transition hover:text-[#00419E]"
                  >
                    Sign Up
                  </button>
                  .
                </p>
              </>
            )}

            {orgStep === 'redirecting' && (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col items-center py-8 text-center"
              >
                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-[#eef4fc] text-[#0056D2] ring-1 ring-[#d9e7fa]">
                  <ShieldCheck className="h-8 w-8" strokeWidth={1.9} />
                </div>
                <div className="mt-5 flex items-center gap-2.5 text-[#0056D2]">
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <h2
                    id="auth-modal-heading"
                    className="font-display text-lg font-bold tracking-tight text-slate-900"
                  >
                    Redirecting to {normalizedOrgDomain} SSO...
                  </h2>
                </div>
                <p className="mt-2 max-w-[280px] text-xs leading-relaxed text-slate-600">
                  Verifying your organization&apos;s identity provider and single sign-on
                  connection.
                </p>
              </div>
            )}

            {orgStep === 'verified' && (
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Verified by {normalizedOrgDomain}
                </div>

                <h2
                  id="auth-modal-heading"
                  className="mt-3 pr-8 font-display text-[24px] leading-tight font-bold tracking-tight text-slate-900"
                >
                  Complete SSO Sign-in
                </h2>
                <p className="mt-1.5 text-[13px] leading-snug text-slate-600">
                  Confirm your organization profile details to access your sponsored workspace.
                </p>

                <form onSubmit={handleOrgVerifiedSubmit} className="mt-5 space-y-3.5" noValidate>
                  <div>
                    <label
                      htmlFor="auth-org-work-email"
                      className="mb-1.5 block text-sm font-semibold text-slate-900"
                    >
                      Work Email <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="auth-org-work-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={orgEmail}
                      onChange={(event) => {
                        setOrgEmail(event.target.value)
                        if (orgEmailError) setOrgEmailError('')
                      }}
                      placeholder={`you@${normalizedOrgDomain}`}
                      className="w-full rounded-lg border border-slate-400/70 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-500 transition outline-none focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                    />
                    {orgEmailError && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">
                        {orgEmailError}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="auth-org-fullname"
                      className="mb-1.5 block text-sm font-semibold text-slate-900"
                    >
                      Full Name{' '}
                      <span className="text-xs font-normal text-slate-500">(optional)</span>
                    </label>
                    <input
                      id="auth-org-fullname"
                      type="text"
                      autoComplete="name"
                      value={orgFullName}
                      onChange={(event) => setOrgFullName(event.target.value)}
                      placeholder="Enter your full name"
                      className="w-full rounded-lg border border-slate-400/70 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-500 transition outline-none focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                    />
                  </div>

                  <label
                    htmlFor="auth-org-admin-toggle"
                    className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-slate-200 bg-[#f5f7fb] px-3.5 py-2.5 transition hover:border-[#0056D2]/40"
                  >
                    <span className="text-xs font-semibold text-slate-800">
                      Sign in as Org Admin (demo)
                    </span>
                    <button
                      id="auth-org-admin-toggle"
                      type="button"
                      role="switch"
                      aria-checked={orgIsAdmin}
                      onClick={() => setOrgIsAdmin((prev) => !prev)}
                      className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0056D2] focus-visible:ring-offset-2 ${
                        orgIsAdmin ? 'bg-[#0056D2]' : 'bg-slate-300'
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow transition duration-200 ease-in-out ${
                          orgIsAdmin ? 'translate-x-4' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </label>

                  <button
                    type="submit"
                    id="auth-org-sso-continue"
                    className="mt-2 w-full cursor-pointer rounded-lg bg-[#0056D2] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#00419E]"
                  >
                    Continue
                  </button>
                </form>

                <p className="mt-4 text-xs text-slate-600">
                  Not {normalizedOrgDomain}?{' '}
                  <button
                    type="button"
                    id="auth-org-change-domain"
                    onClick={resetOrgFlow}
                    className="font-semibold text-[#0056D2] underline underline-offset-2 hover:text-[#00419E]"
                  >
                    Change organization
                  </button>
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
