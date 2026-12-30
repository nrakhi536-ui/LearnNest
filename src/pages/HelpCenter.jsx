import {
  Award,
  BookOpen,
  ChevronDown,
  CreditCard,
  HelpCircle,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

const CATEGORIES = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    description: 'Enroll in courses, navigate lessons, and track your learning progress.',
    icon: BookOpen,
    accent: 'bg-[#eef4fc] text-[#0056D2]',
  },
  {
    id: 'account-sso',
    title: 'Account & SSO',
    description: 'Manage your profile, organization single sign-on, and recovery email.',
    icon: ShieldCheck,
    accent: 'bg-emerald-50 text-emerald-700',
  },
  {
    id: 'certificates',
    title: 'Certificates',
    description: 'Earn, verify, and share your course and specialization certificates.',
    icon: Award,
    accent: 'bg-amber-50 text-amber-700',
  },
  {
    id: 'billing-purchases',
    title: 'Billing & Purchases',
    description: 'Subscriptions, LearnNest PLUS plans, invoices, and refund policies.',
    icon: CreditCard,
    accent: 'bg-indigo-50 text-indigo-700',
  },
]

const FAQS = [
  {
    id: 'gs-1',
    category: 'getting-started',
    categoryLabel: 'Getting Started',
    question: 'How do I enroll in a course on LearnNest?',
    answer:
      'Browse the catalog from the Courses page or Explore menu, open any course detail page, and click Enroll. Enrolled courses immediately appear in My Learning so you can pick up right where you left off.',
  },
  {
    id: 'gs-2',
    category: 'getting-started',
    categoryLabel: 'Getting Started',
    question: 'Can I learn at my own pace across devices?',
    answer:
      'Yes. LearnNest tracks your completed lessons and course progress automatically so you can study on desktop, tablet, or mobile whenever it fits your schedule.',
  },
  {
    id: 'as-1',
    category: 'account-sso',
    categoryLabel: 'Account & SSO',
    question: 'How do I sign in with my organization SSO?',
    answer:
      'Open the Log In modal, choose "Sign up with your organization", enter your work or university domain (such as nmcollege.edu), and complete the SSO verification step to access your sponsored workspace.',
  },
  {
    id: 'as-2',
    category: 'account-sso',
    categoryLabel: 'Account & SSO',
    question: 'Why should I add a Personal Recovery Email?',
    answer:
      'Adding a personal recovery email on your Profile & Settings page helps you retain access to your earned certificates and learning history even if you change organizations later.',
  },
  {
    id: 'as-3',
    category: 'account-sso',
    categoryLabel: 'Account & SSO',
    question: 'Can I switch between my Organization and Personal workspace?',
    answer:
      'Yes. Organization members can open the account avatar menu in the top navigation bar and use Switch Workspace to move seamlessly between Organization Home and their Personal home view.',
  },
  {
    id: 'cert-1',
    category: 'certificates',
    categoryLabel: 'Certificates',
    question: 'When do I earn a course certificate?',
    answer:
      'Once you complete 100% of the lessons in an enrolled course, your certificate is earned automatically and reflected in your Profile and Organization Dashboard stats.',
  },
  {
    id: 'cert-2',
    category: 'certificates',
    categoryLabel: 'Certificates',
    question: 'Are certificates included with sponsored organization accounts?',
    answer:
      'Yes. Learners accessing assigned tracks through a verified organization account earn certificates at no additional personal cost.',
  },
  {
    id: 'bill-1',
    category: 'billing-purchases',
    categoryLabel: 'Billing & Purchases',
    question: 'What is the difference between a single course and LearnNest PLUS?',
    answer:
      'A single learning program gives you full access to one course or specialization, while LearnNest PLUS unlocks unlimited access to thousands of courses, guided projects, and certificates for one monthly or annual fee.',
  },
  {
    id: 'bill-2',
    category: 'billing-purchases',
    categoryLabel: 'Billing & Purchases',
    question: 'Can I cancel or change my plan anytime?',
    answer:
      'You can manage your active purchases and subscription settings anytime from the My Purchases page. Cancellations stop future renewals while preserving access through the end of your billing period.',
  },
]

export default function HelpCenter() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [openFaqId, setOpenFaqId] = useState('gs-1')

  const normalizedQuery = searchQuery.trim().toLowerCase()

  const filteredFaqs = FAQS.filter((faq) => {
    const matchesCategory = !selectedCategory || faq.category === selectedCategory
    const matchesQuery =
      !normalizedQuery ||
      faq.question.toLowerCase().includes(normalizedQuery) ||
      faq.answer.toLowerCase().includes(normalizedQuery) ||
      faq.categoryLabel.toLowerCase().includes(normalizedQuery)
    return matchesCategory && matchesQuery
  })

  const toggleFaq = (id) => {
    setOpenFaqId((prev) => (prev === id ? null : id))
  }

  const handleCategoryClick = (categoryId) => {
    setSelectedCategory((prev) => (prev === categoryId ? null : categoryId))
  }

  return (
    <div className="min-h-[calc(100vh-12rem)] overflow-x-hidden bg-[#f5f7fb]">
      {/* Hero Banner with Search */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-10 text-center sm:px-6 sm:py-14 lg:px-8">
          <div className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-[#eef4fc] px-3 py-1 text-xs font-semibold text-[#0056D2]">
            <HelpCircle className="h-3.5 w-3.5" />
            Learner Help Center
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            How can we help you today?
          </h1>
          <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Search quick answers about courses, organization SSO, certificates, and billing.
          </p>

          <div className="mx-auto mt-6 max-w-xl">
            <div className="relative flex items-center">
              <Search className="pointer-events-none absolute left-4 h-5 w-5 text-slate-400" />
              <input
                id="help-center-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search FAQs (e.g., SSO, certificates, billing)..."
                aria-label="Search frequently asked questions"
                className="h-12 w-full rounded-full border border-slate-300 bg-white pr-11 pl-12 text-sm text-slate-900 placeholder:text-slate-500 shadow-sm transition outline-none focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 rounded-full p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {/* Category Cards */}
        <section aria-labelledby="help-categories-heading">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              id="help-categories-heading"
              className="font-display text-lg font-bold text-slate-900 sm:text-xl"
            >
              Browse by topic
            </h2>
            {selectedCategory && (
              <button
                type="button"
                onClick={() => setSelectedCategory(null)}
                className="text-xs font-semibold text-[#0056D2] hover:text-[#00419E] hover:underline"
              >
                Show all topics
              </button>
            )}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((category) => {
              const Icon = category.icon
              const isSelected = selectedCategory === category.id
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleCategoryClick(category.id)}
                  className={`flex h-full flex-col items-start rounded-2xl border p-5 text-left shadow-sm transition ${
                    isSelected
                      ? 'border-[#0056D2] bg-[#eef4fc]/60 ring-1 ring-[#0056D2]'
                      : 'border-slate-200 bg-white hover:border-[#0056D2]/40 hover:shadow-md'
                  }`}
                >
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${category.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3.5 font-display text-base font-bold text-slate-900">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {category.description}
                  </p>
                </button>
              )
            })}
          </div>
        </section>

        {/* Expandable Accordion FAQs */}
        <section className="mt-10" aria-labelledby="help-faqs-heading">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              id="help-faqs-heading"
              className="font-display text-lg font-bold text-slate-900 sm:text-xl"
            >
              Frequently Asked Questions
            </h2>
            <span className="text-xs font-medium text-slate-500">
              {filteredFaqs.length} {filteredFaqs.length === 1 ? 'article' : 'articles'}
            </span>
          </div>

          {filteredFaqs.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
              <p className="font-display text-lg font-bold text-slate-900">
                No matching answers found
              </p>
              <p className="mt-1.5 text-sm text-slate-600">
                Try a different keyword or clear the active category filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('')
                  setSelectedCategory(null)
                }}
                className="mt-4 inline-flex items-center justify-center rounded-lg bg-[#0056D2] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#00419E]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {filteredFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id
                return (
                  <div
                    key={faq.id}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
                      onClick={() => toggleFaq(faq.id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-slate-50 sm:px-6"
                    >
                      <div className="min-w-0">
                        <span className="inline-flex rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                          {faq.categoryLabel}
                        </span>
                        <h3 className="mt-1.5 text-sm font-semibold text-slate-900 sm:text-[15px]">
                          {faq.question}
                        </h3>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#0056D2]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-panel-${faq.id}`}
                        className="border-t border-slate-100 px-5 pt-3 pb-4 text-sm leading-relaxed text-slate-600 sm:px-6"
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </section>

        {/* Bottom CTA */}
        <section className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#d9e7fa] bg-[#eef4fc] p-6 sm:flex-row sm:items-center sm:p-7">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Still looking for help?
            </h2>
            <p className="mt-1 text-sm text-slate-700">
              Explore our catalog or review your account settings and purchases.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/courses"
              className="inline-flex items-center justify-center rounded-lg bg-[#0056D2] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#00419E]"
            >
              Browse Courses
            </Link>
            <Link
              to="/profile"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
            >
              Go to Profile
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
