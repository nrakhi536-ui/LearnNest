import { ArrowRight, Check, Sparkles, X } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const FEATURE_ROWS = [
  {
    feature: 'Access to 10,000+ courses & guided projects',
    single: false,
    plus: true,
  },
  {
    feature: 'Unlimited shareable course certificates',
    single: false,
    plus: true,
  },
  {
    feature: 'Full access to 1 selected specialization or course',
    single: true,
    plus: true,
  },
  {
    feature: 'Self-paced deadlines & mobile learning',
    single: true,
    plus: true,
  },
  {
    feature: '14-day money-back guarantee on annual plan',
    single: false,
    plus: true,
  },
]

export default function Plus() {
  const { user, isAuthenticated, openAuthModal } = useAuth()
  const [billingCycle, setBillingCycle] = useState('annual') // 'monthly' | 'annual'

  const isAnnual = billingCycle === 'annual'
  const isOrgUser = isAuthenticated && user?.accountType === 'organization'

  const handlePlanAction = () => {
    if (!isAuthenticated) {
      openAuthModal()
    }
  }

  return (
    <div className="min-h-[calc(100vh-12rem)] overflow-x-hidden bg-[#f5f7fb]">
      {/* Hero Banner */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-12 text-center sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-[#eef4fc] px-3 py-1 text-xs font-bold text-[#0056D2]">
            <Sparkles className="h-3.5 w-3.5" />
            LearnNest
            <span className="rounded-[2px] bg-[#0056D2] px-1.5 py-0.5 text-[9px] leading-none font-bold tracking-wider text-white uppercase">
              PLUS
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Achieve your career goals with LearnNest PLUS
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Subscribe to build job-ready skills from top universities and industry leaders with
            unlimited access to courses, projects, and certificates.
          </p>

          {isOrgUser && (
            <div className="mx-auto mt-5 max-w-xl rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800 sm:text-sm">
              You already have sponsored learning access through{' '}
              <span className="font-bold">{user.organizationName || 'your organization'}</span>.{' '}
              <Link to="/org-dashboard" className="font-semibold underline hover:text-emerald-950">
                Go to Organization Home
              </Link>
              .
            </div>
          )}

          {/* Monthly / Annual Billing Toggle */}
          <div className="mt-8 flex justify-center">
            <div
              role="group"
              aria-label="Billing cycle"
              className="inline-flex items-center rounded-full border border-slate-200 bg-[#f5f7fb] p-1 shadow-inner"
            >
              <button
                type="button"
                id="plus-toggle-monthly"
                aria-pressed={!isAnnual}
                onClick={() => setBillingCycle('monthly')}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                  !isAnnual
                    ? 'bg-white text-[#0056D2] shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                id="plus-toggle-annual"
                aria-pressed={isAnnual}
                onClick={() => setBillingCycle('annual')}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition ${
                  isAnnual
                    ? 'bg-white text-[#0056D2] shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Annual
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
                  Save 44%
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        {/* 2 Pricing Cards */}
        <section
          aria-label="Pricing plans"
          className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-stretch"
        >
          {/* Single Learning Program */}
          <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900">
                Single Learning Program
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Learn a single topic or skill and earn a credential.
              </p>

              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="font-display text-4xl font-bold tracking-tight text-slate-900">
                  {isAnnual ? '$39' : '$49'}
                </span>
                <span className="text-sm font-medium text-slate-500">
                  / month{isAnnual ? ' (billed annually)' : ''}
                </span>
              </div>

              <ul className="mt-6 space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0056D2]" />
                  <span>Full access to one course or specialization</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0056D2]" />
                  <span>Earn a certificate upon completing the program</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0056D2]" />
                  <span>Flexible self-paced learning schedule</span>
                </li>
              </ul>
            </div>

            <Link
              to="/courses"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#0056D2] bg-white px-4 py-3 text-sm font-semibold text-[#0056D2] transition hover:bg-[#eef4fc]"
            >
              Browse Courses
            </Link>
          </article>

          {/* LearnNest PLUS */}
          <article className="relative flex flex-col justify-between rounded-2xl border-2 border-[#0056D2] bg-white p-6 shadow-md sm:p-8">
            <span className="absolute -top-3 left-6 rounded-full bg-[#0056D2] px-3 py-1 text-[11px] font-bold tracking-wide text-white uppercase shadow-sm">
              Most Popular
            </span>

            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  LearnNest
                </h2>
                <span className="rounded-[3px] bg-[#0056D2] px-1.5 py-0.5 text-[10px] leading-none font-bold tracking-wider text-white uppercase">
                  PLUS
                </span>
              </div>
              <p className="mt-1.5 text-sm text-slate-600">
                Complete multiple courses and earn unlimited certificates.
              </p>

              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="font-display text-4xl font-bold tracking-tight text-slate-900">
                  {isAnnual ? '$33' : '$59'}
                </span>
                <span className="text-sm font-medium text-slate-500">
                  / month{isAnnual ? ' ($399 billed annually)' : ''}
                </span>
              </div>

              <ul className="mt-6 space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0056D2]" />
                  <span>Unlimited access to 10,000+ courses and guided projects</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0056D2]" />
                  <span>Earn unlimited certificates for your resume and LinkedIn</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0056D2]" />
                  <span>Cancel anytime with a 14-day money-back guarantee</span>
                </li>
              </ul>
            </div>

            {isAuthenticated ? (
              <Link
                to="/courses"
                id="plus-cta-btn"
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0056D2] px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#00419E]"
              >
                Start Learning with PLUS
                <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <button
                type="button"
                id="plus-cta-btn"
                onClick={handlePlanAction}
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0056D2] px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#00419E]"
              >
                Start 7-Day Free Trial
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </article>
        </section>

        {/* Compact Feature Checklist */}
        <section
          aria-labelledby="plus-comparison-heading"
          className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="border-b border-slate-200 px-6 py-4">
            <h2
              id="plus-comparison-heading"
              className="font-display text-lg font-bold text-slate-900"
            >
              Compare plan features
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[420px] text-left text-sm">
              <thead className="bg-[#f5f7fb] text-xs font-semibold tracking-wider text-slate-600 uppercase">
                <tr>
                  <th className="px-6 py-3.5">Feature</th>
                  <th className="px-4 py-3.5 text-center">Single Program</th>
                  <th className="px-4 py-3.5 text-center text-[#0056D2]">LearnNest PLUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {FEATURE_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td className="px-6 py-3.5 font-medium text-slate-800">{row.feature}</td>
                    <td className="px-4 py-3.5 text-center">
                      {row.single ? (
                        <Check className="mx-auto h-4 w-4 text-emerald-600" aria-label="Included" />
                      ) : (
                        <X className="mx-auto h-4 w-4 text-slate-300" aria-label="Not included" />
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      {row.plus ? (
                        <Check className="mx-auto h-4 w-4 text-[#0056D2]" aria-label="Included" />
                      ) : (
                        <X className="mx-auto h-4 w-4 text-slate-300" aria-label="Not included" />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  )
}
