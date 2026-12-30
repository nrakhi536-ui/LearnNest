import {
  BookOpen,
  Building2,
  ChevronDown,
  LogOut,
  Menu,
  Search,
  Sparkles,
  User,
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

export default function Navbar() {
  const { user, isAuthenticated, logout, openAuthModal } = useAuth()
  const [exploreOpen, setExploreOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileExploreOpen, setMobileExploreOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const exploreRef = useRef(null)
  const userMenuRef = useRef(null)
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const activeAudience =
    pathname === '/business' || pathname.startsWith('/business/')
      ? 'For Businesses'
      : pathname === '/universities' || pathname.startsWith('/universities/')
        ? 'For Universities'
        : pathname === '/governments' || pathname.startsWith('/governments/')
          ? 'For Governments'
          : 'For Individuals'

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (exploreRef.current && !exploreRef.current.contains(event.target)) {
        setExploreOpen(false)
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false)
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setExploreOpen(false)
        setUserMenuOpen(false)
        setMobileMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const handleSearchSubmit = (event) => {
    event.preventDefault()
    const trimmed = searchQuery.trim()
    setMobileMenuOpen(false)
    setExploreOpen(false)
    navigate(trimmed ? `/courses?q=${encodeURIComponent(trimmed)}` : '/courses')
  }

  const handleCategorySelect = (category) => {
    setExploreOpen(false)
    setMobileMenuOpen(false)
    setMobileExploreOpen(false)
    navigate(`/courses?category=${encodeURIComponent(category)}`)
  }

  const handleLogout = () => {
    setUserMenuOpen(false)
    setMobileMenuOpen(false)
    logout()
  }

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white shadow-[0_1px_0_0_rgba(226,232,240,1)]">
        {/* Dark Top Audience Bar */}
        <div className="bg-[#0a0a0a] text-white">
          <div className="mx-auto flex h-10 max-w-[1440px] items-stretch overflow-x-auto px-4 sm:px-6 lg:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div
              role="tablist"
              aria-label="Audience"
              className="flex items-stretch gap-3 sm:gap-7"
            >
              {audienceTabs.map((tab) => {
                const isActive = activeAudience === tab.label
                const className = `relative flex shrink-0 items-center whitespace-nowrap text-[11px] transition-colors sm:text-[13px] ${
                  isActive
                    ? 'font-semibold text-white'
                    : 'font-normal text-slate-300 hover:text-white'
                }`

                if (tab.to) {
                  return (
                    <Link
                      key={tab.label}
                      to={tab.to}
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setMobileMenuOpen(false)}
                      className={className}
                    >
                      {tab.label}
                      {isActive && (
                        <span className="absolute inset-x-0 bottom-0 h-[3px] bg-white" />
                      )}
                    </Link>
                  )
                }

                return (
                  <button
                    key={tab.label}
                    type="button"
                    role="tab"
                    aria-selected={false}
                    className={className}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Main White Navbar */}
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:gap-5 lg:px-8">
          {/* Left: Hamburger (mobile) + Brand + Explore + Nav Link */}
          <div className="flex shrink-0 items-center gap-3 lg:gap-5">
            <button
              type="button"
              id="nav-menu-toggle"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 transition hover:bg-slate-100 lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <Link
              to="/"
              id="nav-brand"
              onClick={() => {
                setSearchQuery('')
                setMobileMenuOpen(false)
              }}
              className="flex items-center gap-2 focus:outline-none"
            >
              <img src={logoMark} alt="LearnNest" className="h-7 w-7 sm:h-8 sm:w-8" />
              <span className="font-display text-[22px] font-extrabold tracking-tight text-[#0056D2] sm:text-[24px]">
                learnnest
              </span>
            </Link>

            {/* Desktop Explore Dropdown */}
            <div ref={exploreRef} className="relative hidden lg:block">
              <button
                type="button"
                id="nav-explore-trigger"
                aria-expanded={exploreOpen}
                aria-haspopup="menu"
                onClick={() => setExploreOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-sm font-medium transition ${
                  exploreOpen
                    ? 'bg-brand-50 text-[#0056D2]'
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

              {exploreOpen && (
                <div
                  role="menu"
                  className="absolute top-full left-0 mt-2 w-72 rounded-xl border border-slate-200 bg-white p-2 shadow-xl"
                >
                  <p className="px-3 pt-2 pb-1.5 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                    Browse by category
                  </p>
                  {categories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      role="menuitem"
                      onClick={() => handleCategorySelect(category)}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-700 transition hover:bg-brand-50 hover:text-[#0056D2]"
                    >
                      <span>{category}</span>
                      <span className="text-xs text-slate-400">→</span>
                    </button>
                  ))}
                  <div className="my-2 border-t border-slate-100" />
                  <Link
                    to="/courses"
                    role="menuitem"
                    onClick={() => setExploreOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#0056D2] transition hover:bg-brand-50"
                  >
                    View all courses
                  </Link>
                  <Link
                    to="/my-learning"
                    role="menuitem"
                    onClick={() => setExploreOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                  >
                    My Learning
                  </Link>
                </div>
              )}
            </div>

            <NavLink
              to="/my-learning"
              id="nav-my-learning"
              className={({ isActive }) =>
                `hidden text-sm font-medium transition lg:inline-block ${
                  isActive
                    ? 'text-[#0056D2]'
                    : 'text-slate-700 hover:text-[#0056D2]'
                }`
              }
            >
              My Learning
            </NavLink>
          </div>

          {/* Center: Rounded Search Bar (desktop & tablet) */}
          <form
            onSubmit={handleSearchSubmit}
            role="search"
            className="hidden flex-1 justify-center md:flex"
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

          {/* Right: Sparkle + Log In + Join for Free */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3 lg:gap-4">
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

            {isAuthenticated && user ? (
              <div ref={userMenuRef} className="relative">
                <button
                  type="button"
                  id="nav-user-menu-trigger"
                  aria-expanded={userMenuOpen}
                  aria-haspopup="menu"
                  aria-label="Account menu"
                  onClick={() => setUserMenuOpen((prev) => !prev)}
                  className="flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1 pr-2.5 pl-1 transition hover:border-slate-300 hover:bg-slate-50"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0056D2] text-xs font-bold text-white">
                    {user.initials}
                  </span>
                  <span className="hidden max-w-[110px] truncate text-sm font-medium text-slate-800 sm:inline">
                    {user.name}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-500 transition-transform ${
                      userMenuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {userMenuOpen && (
                  <div
                    role="menu"
                    className="absolute top-full right-0 z-50 mt-2 w-64 max-w-[calc(100vw-2rem)] rounded-xl border border-slate-200 bg-white p-2 shadow-xl"
                  >
                    <div className="px-3 py-2.5">
                      <p className="truncate text-sm font-bold text-slate-900">
                        {user.name}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        {user.email}
                      </p>
                      <div className="mt-2">
                        {user.accountType === 'organization' ? (
                          <span className="inline-flex max-w-full items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700">
                            <Building2 className="h-3 w-3 shrink-0" />
                            <span className="truncate">
                              {user.organizationName || 'Organization'}
                            </span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#0056D2]">
                            <User className="h-3 w-3 shrink-0" />
                            Individual
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="my-1.5 border-t border-slate-100" />

                    <Link
                      to="/my-learning"
                      role="menuitem"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-brand-50 hover:text-[#0056D2]"
                    >
                      <BookOpen className="h-4 w-4 shrink-0" />
                      My Learning
                    </Link>

                    <button
                      type="button"
                      id="nav-user-logout"
                      role="menuitem"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm font-medium text-red-600 transition hover:bg-red-50"
                    >
                      <LogOut className="h-4 w-4 shrink-0" />
                      Log Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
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
            className="max-h-[calc(100vh-160px)] overflow-y-auto border-t border-slate-200 bg-white px-4 py-4 shadow-lg lg:hidden"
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
            </div>

            <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-4 sm:hidden">
              {isAuthenticated && user ? (
                <>
                  <div className="flex items-center gap-3 rounded-lg bg-slate-50 px-3 py-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0056D2] text-xs font-bold text-white">
                      {user.initials}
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
    </>
  )
}
