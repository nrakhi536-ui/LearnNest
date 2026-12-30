import {
  ArrowLeftRight,
  Bell,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Globe,
  HelpCircle,
  Languages,
  LogOut,
  Menu,
  MessageSquare,
  Search,
  Sparkles,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import logoMark from '../assets/learnnest-mark.svg'
import { useAuth } from '../context/AuthContext'
import courses from '../data/courses.json'

const audienceTabs = [
  { label: 'For Individuals', to: '/' },
  { label: 'For Businesses', to: '/business' },
  { label: 'For Universities', to: '/universities' },
  { label: 'For Governments', to: '/governments' },
]

const categories = [...new Set(courses.map((course) => course.category))]

const EXPLORE_ROLES = [
  { label: 'AI Series', query: 'AI', badge: 'New' },
  { label: 'Data Analyst', query: 'Data Analyst' },
  { label: 'Project Manager', query: 'Project Manager' },
  { label: 'Cyber Security Analyst', query: 'Cybersecurity' },
  { label: 'Data Scientist', query: 'Data Science' },
  { label: 'Business Intelligence Analyst', query: 'Business Intelligence' },
  { label: 'Digital Marketing Specialist', query: 'Digital Marketing' },
  { label: 'UI / UX Designer', query: 'UX Design' },
  { label: 'Machine Learning Engineer', query: 'Machine Learning' },
  { label: 'Social Media Specialist', query: 'Social Media' },
  { label: 'Computer Support Specialist', query: 'IT Support' },
]

const EXPLORE_CATEGORIES = [
  'Artificial Intelligence',
  'Business',
  'Data Science',
  'Information Technology',
  'Computer Science',
  'Healthcare',
  'Physical Science and Engineering',
  'Personal Development',
  'Social Sciences',
  'Language Learning',
  'Arts and Humanities',
]

const CERT_CATEGORIES = [
  'Business',
  'Computer Science',
  'Data Science',
  'Information Technology',
]

const ONLINE_DEGREES = [
  "Bachelor's Degrees",
  "Master's Degrees",
  'University Certificates',
]

const TRENDING_SKILLS = [
  'Python',
  'Artificial Intelligence',
  'Excel',
  'Machine Learning',
  'SQL',
  'Project Management',
  'Power BI',
  'Marketing',
]

const LANGUAGES = [
  'English',
  'العربية',
  'Azərbaycan dili',
  'Deutsch',
  'Ελληνικά',
  'Español',
  'دری',
  'Suomi',
  'Français',
  'हिन्दी',
  'Magyar',
  'Bahasa Indonesia',
  'Italiano',
  '日本語',
  '한국어',
  'Қазақша',
  'Bahasa Melayu',
  'Nederlands',
  'Polski',
  'Português',
  'Русский',
  'Türkçe',
  'Українська',
  'Tiếng Việt',
  '中文',
]

const LANG_STORAGE_KEY = 'learnnest_language_v1'

function loadStoredLanguage() {
  if (typeof window === 'undefined') return 'English'
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY)
    return saved && LANGUAGES.includes(saved) ? saved : 'English'
  } catch {
    return 'English'
  }
}

export default function Navbar() {
  const { user, isAuthenticated, logout, openAuthModal, switchWorkspace } = useAuth()
  const [openMenu, setOpenMenu] = useState(null) // 'explore' | 'help' | 'language' | 'notifications' | 'user' | null
  const [selectedLanguage, setSelectedLanguage] = useState(loadStoredLanguage)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileExploreOpen, setMobileExploreOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [chatOpen, setChatOpen] = useState(false)
  const [chatSubject, setChatSubject] = useState('')
  const [chatMessage, setChatMessage] = useState('')
  const [chatError, setChatError] = useState('')
  const [chatToast, setChatToast] = useState('')

  const headerRef = useRef(null)
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const isOrgAccount = Boolean(isAuthenticated && user?.accountType === 'organization')
  const orgBadgeLabel = (
    user?.organizationName ||
    (user?.email && user.email.includes('@') ? user.email.split('@')[1] : 'ORG')
  ).toUpperCase()
  const activeWorkspace = user?.activeWorkspace === 'personal' ? 'personal' : 'organization'

  const activeAudience =
    pathname === '/business' || pathname.startsWith('/business/')
      ? 'For Businesses'
      : pathname === '/universities' || pathname.startsWith('/universities/')
        ? 'For Universities'
        : pathname === '/governments' || pathname.startsWith('/governments/')
          ? 'For Governments'
          : 'For Individuals'

  const exploreOpen = openMenu === 'explore'
  const helpOpen = openMenu === 'help'
  const languageOpen = openMenu === 'language'
  const notificationsOpen = openMenu === 'notifications'
  const userMenuOpen = openMenu === 'user'

  const toggleMenu = (name) => {
    setOpenMenu((prev) => (prev === name ? null : name))
  }

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setOpenMenu(null)
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenMenu(null)
        setMobileMenuOpen(false)
        setChatOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  useEffect(() => {
    if (!chatToast) return undefined
    const timerId = window.setTimeout(() => {
      setChatToast('')
    }, 3500)
    return () => window.clearTimeout(timerId)
  }, [chatToast])

  const handleLanguageSelect = (lang) => {
    setSelectedLanguage(lang)
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang)
    } catch {
      // Ignore storage errors gracefully
    }
    setOpenMenu(null)
  }

  const handleSearchSubmit = (event) => {
    event.preventDefault()
    const trimmed = searchQuery.trim()
    setMobileMenuOpen(false)
    setOpenMenu(null)
    navigate(trimmed ? `/courses?q=${encodeURIComponent(trimmed)}` : '/courses')
  }

  const handleCategorySelect = (category) => {
    setOpenMenu(null)
    setMobileMenuOpen(false)
    setMobileExploreOpen(false)
    navigate(`/courses?category=${encodeURIComponent(category)}`)
  }

  const handleQuerySelect = (query) => {
    setOpenMenu(null)
    setMobileMenuOpen(false)
    setMobileExploreOpen(false)
    navigate(`/courses?q=${encodeURIComponent(query)}`)
  }

  const handleLogout = () => {
    setOpenMenu(null)
    setMobileMenuOpen(false)
    logout()
  }

  const handleSwitchWorkspace = (workspace) => {
    switchWorkspace(workspace)
    setOpenMenu(null)
    setMobileMenuOpen(false)
    navigate(workspace === 'organization' ? '/org-dashboard' : '/')
  }

  const handleOpenChatModal = () => {
    setOpenMenu(null)
    setChatError('')
    setChatOpen(true)
  }

  const handleChatSubmit = (event) => {
    event.preventDefault()
    if (!chatSubject.trim() || !chatMessage.trim()) {
      setChatError('Please enter both a subject and message.')
      return
    }
    setChatError('')
    setChatSubject('')
    setChatMessage('')
    setChatOpen(false)
    setChatToast('Message sent! Our support team will reply shortly.')
  }

  const avatarLetter = (user?.initials || user?.name || 'R').slice(0, 1).toUpperCase()

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-40 w-full bg-white shadow-[0_1px_0_0_rgba(226,232,240,1)]"
      >
        {/* Dark Top Audience Bar */}
        {!isAuthenticated && (
          <div className="bg-[#0a0a0a] text-white">
            <div className="mx-auto flex h-10 max-w-[1440px] items-stretch overflow-x-auto px-4 sm:px-6 lg:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <div
                role="tablist"
                aria-label="Audience"
                className="flex items-stretch gap-3 sm:gap-7"
              >
                {audienceTabs.map((tab) => {
                  const isActive = activeAudience === tab.label
                  return (
                    <Link
                      key={tab.label}
                      to={tab.to}
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setMobileMenuOpen(false)
                        setOpenMenu(null)
                      }}
                      className={`relative flex shrink-0 items-center whitespace-nowrap text-[11px] transition-colors sm:text-[13px] ${
                        isActive
                          ? 'font-semibold text-white'
                          : 'font-normal text-slate-300 hover:text-white'
                      }`}
                    >
                      {tab.label}
                      {isActive && (
                        <span className="absolute inset-x-0 bottom-0 h-[3px] bg-white" />
                      )}
                    </Link>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {/* Main White Navbar */}
        <div className="relative mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-2 px-4 sm:gap-3 sm:px-6 lg:gap-5 lg:px-8">
          {/* Left: Hamburger (mobile) + Brand + Explore + My Learning + Degrees */}
          <div className="flex shrink-0 items-center gap-2.5 sm:gap-3 lg:gap-5">
            <button
              type="button"
              id="nav-menu-toggle"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 transition hover:bg-slate-100 md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <Link
              to="/"
              id="nav-brand"
              onClick={() => {
                setSearchQuery('')
                setMobileMenuOpen(false)
                setOpenMenu(null)
              }}
              className="flex items-center gap-2 focus:outline-none"
            >
              <img src={logoMark} alt="LearnNest" className="h-7 w-7 sm:h-8 sm:w-8" />
              <span className="font-display text-[20px] font-extrabold tracking-tight text-[#0056D2] sm:text-[24px]">
                learnnest
              </span>
            </Link>

            {isOrgAccount && (
              <Link
                to="/org-dashboard"
                id="nav-org-badge"
                onClick={() => {
                  setMobileMenuOpen(false)
                  setOpenMenu(null)
                }}
                title={`Go to ${user.organizationName || orgBadgeLabel} dashboard`}
                className="hidden max-w-[140px] items-center gap-1 truncate rounded-full border border-[#d9e7fa] bg-[#eef4fc] px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#0056D2] transition hover:bg-[#dfeafa] sm:inline-flex"
              >
                <Building2 className="h-3 w-3 shrink-0" />
                <span className="truncate">{orgBadgeLabel}</span>
              </Link>
            )}

            {/* Desktop Explore Mega-Dropdown Trigger */}
            <div className="hidden md:block">
              <button
                type="button"
                id="nav-explore-trigger"
                aria-expanded={exploreOpen}
                aria-haspopup="menu"
                onClick={() => toggleMenu('explore')}
                className={`inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-sm font-medium transition ${
                  exploreOpen
                    ? 'bg-[#e8f0fe] text-[#0056D2]'
                    : 'text-slate-700 hover:bg-slate-50 hover:text-[#0056D2]'
                }`}
              >
                Explore
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    exploreOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            <NavLink
              to="/my-learning"
              id="nav-my-learning"
              onClick={() => setOpenMenu(null)}
              className={({ isActive }) =>
                `hidden text-sm font-medium whitespace-nowrap transition md:inline-block ${
                  isActive
                    ? 'font-semibold text-[#0056D2]'
                    : 'text-slate-700 hover:text-[#0056D2]'
                }`
              }
            >
              My Learning
            </NavLink>

            <NavLink
              to="/degrees"
              id="nav-degrees"
              onClick={() => setOpenMenu(null)}
              className={({ isActive }) =>
                `hidden text-sm font-medium whitespace-nowrap transition md:inline-block ${
                  isActive
                    ? 'font-semibold text-[#0056D2]'
                    : 'text-slate-700 hover:text-[#0056D2]'
                }`
              }
            >
              Degrees
            </NavLink>
          </div>

          {/* Center: Rounded Search Bar (desktop & tablet) */}
          <form
            onSubmit={handleSearchSubmit}
            role="search"
            className="hidden min-w-0 flex-1 justify-center md:flex"
          >
            <div className="relative flex w-full max-w-[460px] items-center">
              <input
                id="nav-search-input"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="What do you want to learn?"
                aria-label="What do you want to learn?"
                className="h-11 w-full rounded-full border border-slate-300 bg-white pr-12 pl-5 text-sm text-slate-900 placeholder:text-slate-500 transition outline-none focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
              />
              <button
                type="submit"
                id="nav-search-submit"
                aria-label="Search courses"
                className="absolute right-1 flex h-9 w-9 items-center justify-center rounded-full bg-[#0056D2] text-white transition hover:bg-[#00419E]"
              >
                <Search className="h-4 w-4" />
              </button>
            </div>
          </form>

          {/* Right: Signed-in Icon Bar or Log In / Join for Free */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-2 lg:gap-2.5">
            {isAuthenticated && user ? (
              <>
                {/* Help (?) Dropdown */}
                <div className="relative hidden sm:block">
                  <button
                    type="button"
                    id="nav-help-trigger"
                    aria-label="Help menu"
                    aria-expanded={helpOpen}
                    aria-haspopup="menu"
                    onClick={() => toggleMenu('help')}
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition ${
                      helpOpen
                        ? 'bg-slate-100 text-[#0056D2]'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <HelpCircle className="h-5 w-5" strokeWidth={1.75} />
                  </button>

                  {helpOpen && (
                    <div
                      role="menu"
                      className="absolute top-full right-0 z-50 mt-2.5 w-56 max-w-[calc(100vw-2rem)] rounded-xl border border-slate-200 bg-white py-2 shadow-xl"
                    >
                      <Link
                        to="/help-center"
                        role="menuitem"
                        id="nav-help-center-link"
                        onClick={() => setOpenMenu(null)}
                        className="flex w-full items-center px-5 py-2.5 text-left text-sm font-medium text-slate-800 transition hover:bg-slate-50 hover:text-[#0056D2]"
                      >
                        Help Center
                      </Link>
                      <button
                        type="button"
                        role="menuitem"
                        id="nav-chat-with-us"
                        onClick={handleOpenChatModal}
                        className="flex w-full items-center px-5 py-2.5 text-left text-sm font-medium text-slate-800 transition hover:bg-slate-50 hover:text-[#0056D2]"
                      >
                        Chat with us
                      </button>
                    </div>
                  )}
                </div>

                {/* AI Sparkles Shortcut */}
                <button
                  type="button"
                  id="nav-ai-shortcut"
                  aria-label="Explore AI courses"
                  title="Explore AI & Machine Learning"
                  onClick={() => handleCategorySelect('AI & Machine Learning')}
                  className="hidden h-9 w-9 items-center justify-center rounded-full text-indigo-500 transition hover:bg-indigo-50 lg:inline-flex"
                >
                  <Sparkles className="h-5 w-5 fill-indigo-400/20" />
                </button>

                {/* Language (Globe) Scrollable Dropdown */}
                <div className="relative">
                  <button
                    type="button"
                    id="nav-language-trigger"
                    aria-label="Select language"
                    aria-expanded={languageOpen}
                    aria-haspopup="listbox"
                    onClick={() => toggleMenu('language')}
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition ${
                      languageOpen
                        ? 'bg-slate-100 text-[#0056D2]'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <Globe className="h-5 w-5" strokeWidth={1.75} />
                  </button>

                  {languageOpen && (
                    <div
                      role="listbox"
                      aria-label="Languages"
                      className="absolute top-full right-0 z-50 mt-2.5 w-60 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl"
                    >
                      <div className="max-h-[340px] overflow-y-auto py-1.5">
                        {LANGUAGES.map((lang) => {
                          const isSelected = selectedLanguage === lang
                          return (
                            <button
                              key={lang}
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              onClick={() => handleLanguageSelect(lang)}
                              className={`flex w-full items-center justify-between px-4 py-2 text-left text-sm transition ${
                                isSelected
                                  ? 'bg-[#e8f0fe] font-medium text-slate-900'
                                  : 'text-slate-700 hover:bg-slate-50'
                              }`}
                            >
                              <span className="truncate">{lang}</span>
                              {isSelected && (
                                <Check className="h-4 w-4 shrink-0 text-[#0056D2]" />
                              )}
                            </button>
                          )
                        })}
                      </div>
                      <div className="border-t border-slate-200 bg-white px-4 py-3">
                        <button
                          type="button"
                          onClick={() => setOpenMenu(null)}
                          className="flex w-full items-center justify-center gap-2 text-sm font-medium text-[#0056D2] transition hover:text-[#00419E]"
                        >
                          <Languages className="h-4 w-4" />
                          Add translation feedback
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Notifications (Bell) Popover */}
                <div className="relative">
                  <button
                    type="button"
                    id="nav-notifications-trigger"
                    aria-label="Notifications"
                    aria-expanded={notificationsOpen}
                    onClick={() => toggleMenu('notifications')}
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition ${
                      notificationsOpen
                        ? 'bg-slate-100 text-[#0056D2]'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <Bell className="h-5 w-5" strokeWidth={1.75} />
                  </button>

                  {notificationsOpen && (
                    <div
                      role="region"
                      aria-label="Notifications"
                      className="absolute top-full right-0 z-50 mt-2.5 w-[340px] max-w-[calc(100vw-2rem)] rounded-xl border border-slate-200 bg-white shadow-xl"
                    >
                      <div className="border-b border-slate-200 px-5 py-3.5">
                        <h3 className="text-sm font-bold text-slate-900">
                          Notifications
                        </h3>
                      </div>
                      <div className="px-6 py-8 text-center">
                        <p className="text-xl font-bold tracking-tight text-slate-900">
                          No notifications
                        </p>
                        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                          We&apos;ll let you know when deadlines are approaching, or there
                          is a course update
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* User Avatar (R) Dropdown */}
                <div className="relative ml-0.5">
                  <button
                    type="button"
                    id="nav-user-menu-trigger"
                    aria-expanded={userMenuOpen}
                    aria-haspopup="menu"
                    aria-label="Account menu"
                    onClick={() => toggleMenu('user')}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#062044] text-sm font-bold text-white transition hover:bg-[#0a3066] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0056D2] focus-visible:ring-offset-2"
                  >
                    {avatarLetter}
                  </button>

                  {userMenuOpen && (
                    <div
                      role="menu"
                      className="absolute top-full right-0 z-50 mt-2.5 w-64 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-slate-200 bg-white py-2 shadow-xl"
                    >
                      {isOrgAccount ? (
                        <Link
                          to="/org-dashboard"
                          role="menuitem"
                          id="nav-user-org-home"
                          onClick={() => setOpenMenu(null)}
                          className="flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-800 transition hover:bg-slate-50 hover:text-[#0056D2]"
                        >
                          <Building2 className="h-4 w-4 text-[#0056D2]" />
                          Organization Home
                        </Link>
                      ) : (
                        <Link
                          to="/"
                          role="menuitem"
                          onClick={() => setOpenMenu(null)}
                          className="block px-5 py-2.5 text-sm font-medium text-slate-800 transition hover:bg-slate-50 hover:text-[#0056D2]"
                        >
                          Home
                        </Link>
                      )}

                      {isOrgAccount && (
                        <div className="my-1.5 border-y border-slate-100 px-5 py-2.5">
                          <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                            <ArrowLeftRight className="h-3 w-3" />
                            Switch Workspace
                          </div>
                          <div className="mt-2 grid grid-cols-2 gap-1.5 rounded-lg bg-[#f5f7fb] p-1">
                            <button
                              type="button"
                              role="menuitem"
                              id="nav-switch-org-workspace"
                              onClick={() => handleSwitchWorkspace('organization')}
                              className={`rounded-md px-2 py-1.5 text-xs font-semibold transition ${
                                activeWorkspace === 'organization'
                                  ? 'bg-white text-[#0056D2] shadow-sm'
                                  : 'text-slate-600 hover:text-slate-900'
                              }`}
                            >
                              Organization
                            </button>
                            <button
                              type="button"
                              role="menuitem"
                              id="nav-switch-personal-workspace"
                              onClick={() => handleSwitchWorkspace('personal')}
                              className={`rounded-md px-2 py-1.5 text-xs font-semibold transition ${
                                activeWorkspace === 'personal'
                                  ? 'bg-white text-[#0056D2] shadow-sm'
                                  : 'text-slate-600 hover:text-slate-900'
                              }`}
                            >
                              Personal
                            </button>
                          </div>
                        </div>
                      )}

                      <Link
                        to="/purchases"
                        role="menuitem"
                        onClick={() => setOpenMenu(null)}
                        className="block px-5 py-2.5 text-sm font-medium text-slate-800 transition hover:bg-slate-50 hover:text-[#0056D2]"
                      >
                        My Purchases
                      </Link>
                      <Link
                        to="/profile"
                        role="menuitem"
                        onClick={() => setOpenMenu(null)}
                        className="block px-5 py-2.5 text-sm font-medium text-slate-800 transition hover:bg-slate-50 hover:text-[#0056D2]"
                      >
                        Settings
                      </Link>
                      <Link
                        to="/updates"
                        role="menuitem"
                        onClick={() => setOpenMenu(null)}
                        className="block px-5 py-2.5 text-sm font-medium text-slate-800 transition hover:bg-slate-50 hover:text-[#0056D2]"
                      >
                        Updates
                      </Link>
                      <Link
                        to="/help-center"
                        role="menuitem"
                        id="nav-user-help-center"
                        onClick={() => setOpenMenu(null)}
                        className="block w-full px-5 py-2.5 text-left text-sm font-medium text-slate-800 transition hover:bg-slate-50 hover:text-[#0056D2]"
                      >
                        Help Center
                      </Link>
                      <button
                        type="button"
                        id="nav-user-logout"
                        role="menuitem"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2 px-5 py-2.5 text-left text-sm font-medium text-slate-800 transition hover:bg-slate-50 hover:text-red-600"
                      >
                        Log Out
                      </button>

                      {!isOrgAccount && (
                        <>
                          <div className="my-2 border-t border-slate-200" />

                          <Link
                            to="/plus"
                            role="menuitem"
                            id="nav-user-plus-link"
                            onClick={() => setOpenMenu(null)}
                            className="block px-5 py-2 transition hover:bg-brand-50/70"
                          >
                            <div className="flex items-center gap-1.5">
                              <span className="text-sm font-bold text-[#0056D2]">
                                Get LearnNest
                              </span>
                              <span className="rounded-[2px] bg-[#0056D2] px-1.5 py-0.5 text-[9px] leading-none font-bold tracking-wider text-white uppercase">
                                PLUS
                              </span>
                            </div>
                            <p className="mt-0.5 text-xs text-slate-600">
                              Access 10,000+ courses
                            </p>
                          </Link>
                        </>
                      )}
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <button
                  type="button"
                  id="nav-ai-shortcut"
                  aria-label="Explore AI courses"
                  title="Explore AI & Machine Learning"
                  onClick={() => handleCategorySelect('AI & Machine Learning')}
                  className="hidden h-9 w-9 items-center justify-center rounded-full text-indigo-500 transition hover:bg-indigo-50 lg:inline-flex"
                >
                  <Sparkles className="h-5 w-5 fill-indigo-400/20" />
                </button>

                <button
                  type="button"
                  id="nav-login-button"
                  onClick={() => openAuthModal()}
                  className="hidden rounded-md px-2.5 py-2 text-sm font-medium text-[#0056D2] transition hover:bg-brand-50 sm:inline-flex"
                >
                  Log In
                </button>

                <button
                  type="button"
                  id="nav-join-button"
                  onClick={() => openAuthModal()}
                  className="rounded-md border border-[#0056D2] bg-white px-3.5 py-2 text-sm font-semibold text-[#0056D2] transition hover:bg-brand-50 sm:px-4"
                >
                  Join for Free
                </button>
              </>
            )}
          </div>
        </div>

        {/* Full-Width Desktop Explore Mega-Dropdown */}
        {exploreOpen && (
          <div
            role="menu"
            aria-label="Explore LearnNest"
            className="absolute inset-x-0 top-full z-50 hidden border-t border-slate-200 bg-white shadow-2xl md:block"
          >
            <div className="mx-auto max-w-[1220px] px-8 py-8">
              <div className="grid grid-cols-4 gap-8">
                {/* Column 1: Explore roles */}
                <div>
                  <h3 className="mb-3 text-sm font-bold text-slate-900">
                    Explore roles
                  </h3>
                  <ul className="space-y-2">
                    {EXPLORE_ROLES.map((role) => (
                      <li key={role.label}>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => handleQuerySelect(role.query)}
                          className="inline-flex items-center gap-2 text-left text-[13px] text-slate-700 transition hover:text-[#0056D2] hover:underline"
                        >
                          <span>{role.label}</span>
                          {role.badge && (
                            <span className="rounded-full bg-[#e8e3ff] px-2 py-0.5 text-[11px] font-semibold text-[#5b21b6]">
                              {role.badge}
                            </span>
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/courses"
                    role="menuitem"
                    onClick={() => setOpenMenu(null)}
                    className="mt-3 inline-block text-[13px] font-medium text-slate-900 underline underline-offset-2 transition hover:text-[#0056D2]"
                  >
                    View all
                  </Link>
                </div>

                {/* Column 2: Explore categories */}
                <div>
                  <h3 className="mb-3 text-sm font-bold text-slate-900">
                    Explore categories
                  </h3>
                  <ul className="space-y-2">
                    {EXPLORE_CATEGORIES.map((category) => (
                      <li key={category}>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => handleCategorySelect(category)}
                          className="text-left text-[13px] text-slate-700 transition hover:text-[#0056D2] hover:underline"
                        >
                          {category}
                        </button>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/courses"
                    role="menuitem"
                    onClick={() => setOpenMenu(null)}
                    className="mt-3 inline-block text-[13px] font-medium text-slate-900 underline underline-offset-2 transition hover:text-[#0056D2]"
                  >
                    View all
                  </Link>
                </div>

                {/* Column 3: Professional Certificate + Online degree */}
                <div className="space-y-6">
                  <div>
                    <h3 className="mb-3 text-sm font-bold text-slate-900">
                      Earn a Professional Certificate
                    </h3>
                    <ul className="space-y-2">
                      {CERT_CATEGORIES.map((cert) => (
                        <li key={cert}>
                          <button
                            type="button"
                            role="menuitem"
                            onClick={() => handleCategorySelect(cert)}
                            className="text-left text-[13px] text-slate-700 transition hover:text-[#0056D2] hover:underline"
                          >
                            {cert}
                          </button>
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/courses"
                      role="menuitem"
                      onClick={() => setOpenMenu(null)}
                      className="mt-3 inline-block text-[13px] font-medium text-slate-900 underline underline-offset-2 transition hover:text-[#0056D2]"
                    >
                      View all
                    </Link>
                  </div>

                  <div>
                    <h3 className="mb-3 text-sm font-bold text-slate-900">
                      Earn an online degree
                    </h3>
                    <ul className="space-y-2">
                      {ONLINE_DEGREES.map((degree) => (
                        <li key={degree}>
                          <Link
                            to="/degrees"
                            role="menuitem"
                            onClick={() => setOpenMenu(null)}
                            className="text-[13px] text-slate-700 transition hover:text-[#0056D2] hover:underline"
                          >
                            {degree}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/degrees"
                      role="menuitem"
                      onClick={() => setOpenMenu(null)}
                      className="mt-3 inline-block text-[13px] font-medium text-slate-900 underline underline-offset-2 transition hover:text-[#0056D2]"
                    >
                      View all
                    </Link>
                  </div>
                </div>

                {/* Column 4: Explore trending skills + Certification exam */}
                <div className="space-y-6">
                  <div>
                    <h3 className="mb-3 text-sm font-bold text-slate-900">
                      Explore trending skills
                    </h3>
                    <ul className="space-y-2">
                      {TRENDING_SKILLS.map((skill) => (
                        <li key={skill}>
                          <button
                            type="button"
                            role="menuitem"
                            onClick={() => handleQuerySelect(skill)}
                            className="text-left text-[13px] text-slate-700 transition hover:text-[#0056D2] hover:underline"
                          >
                            {skill}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="mb-3 text-sm font-bold text-slate-900">
                      Prepare for a certification exam
                    </h3>
                    <Link
                      to="/courses"
                      role="menuitem"
                      onClick={() => setOpenMenu(null)}
                      className="text-[13px] font-medium text-slate-900 underline underline-offset-2 transition hover:text-[#0056D2]"
                    >
                      View all
                    </Link>
                  </div>
                </div>
              </div>

              {/* Footer line inside mega-dropdown */}
              <div className="mt-8 border-t border-slate-200 pt-5 text-[13px] text-slate-700">
                <span>Not sure where to begin? </span>
                <Link
                  to="/courses"
                  role="menuitem"
                  onClick={() => setOpenMenu(null)}
                  className="font-medium text-slate-900 underline underline-offset-2 hover:text-[#0056D2]"
                >
                  Browse free courses
                </Link>
                <span> or </span>
                <Link
                  to="/plus"
                  role="menuitem"
                  id="nav-explore-plus-link"
                  onClick={() => setOpenMenu(null)}
                  className="inline-flex items-center gap-1.5 font-medium text-slate-900 underline underline-offset-2 hover:text-[#0056D2]"
                >
                  <span>Learn more about</span>
                  <span className="font-bold text-[#0056D2] no-underline">LearnNest</span>
                  <span className="rounded-[2px] bg-[#0056D2] px-1.5 py-0.5 text-[9px] leading-none font-bold tracking-wider text-white no-underline uppercase">
                    PLUS
                  </span>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Search Bar */}
        <div className="border-t border-slate-100 px-4 py-2.5 md:hidden">
          <form onSubmit={handleSearchSubmit} role="search" className="relative flex items-center">
            <input
              id="nav-mobile-search-input"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="What do you want to learn?"
              aria-label="What do you want to learn?"
              className="h-10 w-full rounded-full border border-slate-300 bg-white pr-11 pl-4 text-sm text-slate-900 placeholder:text-slate-500 transition outline-none focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
            />
            <button
              type="submit"
              aria-label="Search courses"
              className="absolute right-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#0056D2] text-white transition hover:bg-[#00419E]"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile"
            className="max-h-[calc(100vh-160px)] overflow-y-auto border-t border-slate-200 bg-white px-4 py-4 shadow-lg md:hidden"
          >
            <div className="flex flex-col gap-1">
              <NavLink
                to="/"
                end
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive
                      ? 'bg-brand-50 text-[#0056D2]'
                      : 'text-slate-800 hover:bg-slate-50'
                  }`
                }
              >
                Home
              </NavLink>

              {isOrgAccount && (
                <NavLink
                  to="/org-dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold ${
                      isActive
                        ? 'bg-brand-50 text-[#0056D2]'
                        : 'text-[#0056D2] hover:bg-brand-50/70'
                    }`
                  }
                >
                  <Building2 className="h-4 w-4" />
                  <span className="truncate">Organization Home</span>
                </NavLink>
              )}

              <button
                type="button"
                aria-expanded={mobileExploreOpen}
                onClick={() => setMobileExploreOpen((prev) => !prev)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-800 hover:bg-slate-50"
              >
                <span>Explore</span>
                <ChevronDown
                  className={`h-4 w-4 text-slate-500 transition-transform ${
                    mobileExploreOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {mobileExploreOpen && (
                <div className="ml-3 flex flex-col gap-0.5 border-l-2 border-slate-100 pl-3">
                  {categories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => handleCategorySelect(category)}
                      className="rounded-lg px-2.5 py-2 text-left text-sm text-slate-600 hover:bg-brand-50 hover:text-[#0056D2]"
                    >
                      {category}
                    </button>
                  ))}
                </div>
              )}

              <NavLink
                to="/courses"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive
                      ? 'bg-brand-50 text-[#0056D2]'
                      : 'text-slate-800 hover:bg-slate-50'
                  }`
                }
              >
                All Courses
              </NavLink>

              <NavLink
                to="/my-learning"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive
                      ? 'bg-brand-50 text-[#0056D2]'
                      : 'text-slate-800 hover:bg-slate-50'
                  }`
                }
              >
                My Learning
              </NavLink>

              <NavLink
                to="/degrees"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive
                      ? 'bg-brand-50 text-[#0056D2]'
                      : 'text-slate-800 hover:bg-slate-50'
                  }`
                }
              >
                Degrees
              </NavLink>
            </div>

            <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-4 sm:hidden">
              {isAuthenticated && user ? (
                <>
                  <div className="flex items-center gap-3 rounded-lg bg-slate-50 px-3 py-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#062044] text-xs font-bold text-white">
                      {avatarLetter}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-slate-900">
                        {user.name}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        {user.email}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center justify-center gap-2 rounded-md border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                  >
                    <LogOut className="h-4 w-4" />
                    Log Out
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false)
                      openAuthModal()
                    }}
                    className="w-full rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0056D2] transition hover:bg-slate-50"
                  >
                    Log In
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false)
                      openAuthModal()
                    }}
                    className="w-full rounded-md bg-[#0056D2] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#00419E]"
                  >
                    Join for Free
                  </button>
                </>
              )}
            </div>
          </nav>
        )}
      </header>

      {/* Chat with us Support Modal */}
      {chatOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="support-chat-heading"
          onClick={() => setChatOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-[1px]"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-[420px] rounded-2xl bg-white p-6 shadow-2xl sm:p-7"
          >
            <button
              type="button"
              id="support-chat-close"
              aria-label="Close support chat modal"
              onClick={() => setChatOpen(false)}
              className="absolute top-4 right-4 rounded-full p-1.5 text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3 pr-8">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eef4fc] text-[#0056D2]">
                <MessageSquare className="h-5 w-5" />
              </span>
              <div>
                <h2
                  id="support-chat-heading"
                  className="font-display text-lg font-bold text-slate-900"
                >
                  Chat with us
                </h2>
                <p className="text-xs text-slate-600">
                  Send a message to the LearnNest support team.
                </p>
              </div>
            </div>

            <form onSubmit={handleChatSubmit} className="mt-5 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="support-chat-subject"
                  className="mb-1.5 block text-sm font-semibold text-slate-900"
                >
                  Subject <span className="text-red-600">*</span>
                </label>
                <input
                  id="support-chat-subject"
                  type="text"
                  value={chatSubject}
                  onChange={(event) => {
                    setChatSubject(event.target.value)
                    if (chatError) setChatError('')
                  }}
                  placeholder="e.g., Help accessing my certificate"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 transition outline-none focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                />
              </div>

              <div>
                <label
                  htmlFor="support-chat-message"
                  className="mb-1.5 block text-sm font-semibold text-slate-900"
                >
                  Message <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="support-chat-message"
                  rows={4}
                  value={chatMessage}
                  onChange={(event) => {
                    setChatMessage(event.target.value)
                    if (chatError) setChatError('')
                  }}
                  placeholder="Describe how we can help..."
                  className="w-full resize-none rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 transition outline-none focus:border-[#0056D2] focus:ring-2 focus:ring-brand-100"
                />
              </div>

              {chatError && (
                <p className="text-xs font-medium text-red-600">{chatError}</p>
              )}

              <div className="flex items-center justify-end gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setChatOpen(false)}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  id="support-chat-submit"
                  className="rounded-lg bg-[#0056D2] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#00419E]"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Support Chat Toast Confirmation */}
      {chatToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-4 z-50 flex max-w-[calc(100vw-2rem)] items-center gap-2.5 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-lg"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span className="truncate">{chatToast}</span>
        </div>
      )}
    </>
  )
}
