import { Link } from 'react-router-dom'

const topFooterColumns = [
  {
    heading: 'Skills',
    links: [
      { label: 'Accounting', to: '/courses?category=Business' },
      { label: 'Artificial Intelligence (AI)', to: '/courses?category=AI+%26+Machine+Learning' },
      { label: 'Cybersecurity', to: '/courses?category=Cloud+%26+DevOps' },
      { label: 'Data Analytics', to: '/courses?category=Data+Science' },
      { label: 'Digital Marketing', to: '/courses?category=Business' },
      { label: 'Human Resources (HR)', to: '/courses?category=Business' },
      { label: 'Microsoft Excel', to: '/courses?category=Data+Science' },
      { label: 'Project Management', to: '/courses?category=Business' },
      { label: 'Python', to: '/courses?q=Python' },
      { label: 'SQL', to: '/courses?q=SQL' },
    ],
  },
  {
    heading: 'Professional Certificates',
    links: [
      { label: 'Google AI Certificate', to: '/courses?category=AI+%26+Machine+Learning' },
      { label: 'Google Cybersecurity Certificate', to: '/courses?category=Cloud+%26+DevOps' },
      { label: 'Google Data Analytics Certificate', to: '/courses?category=Data+Science' },
      { label: 'Google IT Support Certificate', to: '/courses?category=Cloud+%26+DevOps' },
      { label: 'Google Project Management Certificate', to: '/courses?category=Business' },
      { label: 'Google UX Design Certificate', to: '/courses?category=Design' },
      { label: 'IBM AI Engineering Certificate', to: '/courses?category=AI+%26+Machine+Learning' },
      { label: 'IBM AI Product Manager Certificate', to: '/courses?category=Business' },
      { label: 'IBM Data Science Certificate', to: '/courses?category=Data+Science' },
      { label: 'Intuit Academy Bookkeeping Certificate', to: '/courses?category=Business' },
    ],
  },
  {
    heading: 'Courses & Specializations',
    links: [
      { label: 'AI Essentials Specialization', to: '/courses?category=AI+%26+Machine+Learning' },
      { label: 'AI For Business Specialization', to: '/courses?category=Business' },
      { label: 'AI For Everyone Course', to: '/courses?category=AI+%26+Machine+Learning' },
      { label: 'AI in Healthcare Specialization', to: '/courses?category=AI+%26+Machine+Learning' },
      { label: 'Deep Learning Specialization', to: '/courses?category=AI+%26+Machine+Learning' },
      { label: 'Excel Skills for Business Specialization', to: '/courses?category=Business' },
      { label: 'Financial Markets Course', to: '/courses?category=Business' },
      { label: 'Machine Learning Specialization', to: '/courses?category=AI+%26+Machine+Learning' },
      { label: 'Prompt Engineering for Generative AI', to: '/courses?category=AI+%26+Machine+Learning' },
      { label: 'Python for Everybody Specialization', to: '/courses?q=Python' },
    ],
  },
  {
    heading: 'Career Resources',
    links: [
      { label: 'Career Aptitude Test', to: '/courses' },
      { label: 'CAPM Certification Requirements', to: '/courses?category=Business' },
      { label: 'CompTIA A+ Certification Requirements', to: '/courses?category=Cloud+%26+DevOps' },
      { label: 'CompTIA Security+ Certification Requirements', to: '/courses?category=Cloud+%26+DevOps' },
      { label: 'Essential IT Certifications', to: '/courses?category=Cloud+%26+DevOps' },
      { label: 'High-Income Skills to Learn', to: '/courses' },
      { label: 'How to Learn Artificial Intelligence', to: '/courses?category=AI+%26+Machine+Learning' },
      { label: 'PMP Certification Requirements', to: '/courses?category=Business' },
      { label: 'Popular Cybersecurity Certifications', to: '/courses?category=Cloud+%26+DevOps' },
      { label: 'Real journeys from LearnNest learners', to: '/courses' },
      { label: 'Share your LearnNest learning story', to: '/my-learning' },
    ],
  },
]

const bottomFooterColumns = [
  {
    heading: 'LearnNest',
    links: [
      { label: 'About', to: '/' },
      { label: 'Leadership', to: '/' },
      { label: 'Careers', to: '/courses' },
      { label: 'Catalog', to: '/courses' },
      { label: 'LearnNest Plus', to: '/courses' },
      { label: 'Professional Certificates', to: '/courses' },
      { label: 'Degrees', to: '/courses' },
      { label: 'For Enterprise', to: '/courses?category=Business' },
      { label: 'For Government', to: '/courses' },
      { label: 'For Campus', to: '/courses' },
      { label: 'Become a Partner', to: '/courses' },
    ],
  },
  {
    heading: 'Community',
    links: [
      { label: 'Learners', to: '/my-learning' },
      { label: 'Partners', to: '/courses' },
      { label: 'Beta Testers', to: '/courses' },
      { label: 'Free Courses', to: '/courses' },
      { label: 'Blog', to: '/courses' },
      { label: 'The LearnNest Podcast', to: '/courses' },
      { label: 'Tech Blog', to: '/courses' },
      { label: 'Social Impact', to: '/courses' },
    ],
  },
  {
    heading: 'More',
    links: [
      { label: 'Press', to: '/' },
      { label: 'Investors', to: '/' },
      { label: 'Terms', to: '/' },
      { label: 'Privacy', to: '/' },
      { label: 'Help', to: '/' },
      { label: 'Accessibility', to: '/' },
      { label: 'Contact', to: '/' },
      { label: 'Articles', to: '/courses' },
      { label: 'Directory', to: '/courses' },
      { label: 'Affiliates', to: '/' },
      { label: 'Modern Slavery Statement', to: '/' },
      { label: 'Cookies Preference Center', to: '/' },
    ],
  },
]

const socialLinks = [
  {
    label: 'Facebook',
    href: '#facebook',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.1H7.5v3h2.7V21h3.3z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: '#linkedin',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M6.9 8.8H3.8V19h3.1V8.8zM5.3 4.1a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6zM20.2 13.1c0-3-1.6-4.5-3.8-4.5-1.8 0-2.6 1-3 1.7V8.8H10.3c.1 1 0 10.2 0 10.2h3.1v-5.7c0-.3 0-.6.1-.8.2-.6.8-1.2 1.7-1.2 1.2 0 1.7.9 1.7 2.2V19H20v-5.9z" />
      </svg>
    ),
  },
  {
    label: 'Twitter',
    href: '#twitter',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M21 6.7c-.7.3-1.4.5-2.1.6.8-.5 1.3-1.2 1.6-2-.7.4-1.5.7-2.4.9A3.7 3.7 0 0 0 11.8 9c0 .3 0 .6.1.8-3.1-.1-5.8-1.6-7.6-3.9-.3.6-.5 1.2-.5 1.9 0 1.3.7 2.4 1.6 3.1-.6 0-1.2-.2-1.7-.5v.1c0 1.8 1.3 3.3 3 3.6-.3.1-.6.1-1 .1-.2 0-.5 0-.7-.1.5 1.5 1.9 2.6 3.5 2.6A7.5 7.5 0 0 1 3 18.2a10.6 10.6 0 0 0 5.7 1.7c6.8 0 10.6-5.7 10.6-10.6v-.5c.7-.5 1.3-1.2 1.7-2.1z" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: '#youtube',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M21.2 7.5a2.5 2.5 0 0 0-1.8-1.8C17.8 5.3 12 5.3 12 5.3s-5.8 0-7.4.4a2.5 2.5 0 0 0-1.8 1.8C2.4 9.1 2.4 12 2.4 12s0 2.9.4 4.5a2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.4.4 7.4.4s5.8 0 7.4-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.5.4-4.5s0-2.9-.4-4.5zM10.1 15V9l5 3-5 3z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: '#instagram',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-[1.9]" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="4.5" />
        <circle cx="12" cy="12" r="3.6" />
        <circle cx="17.1" cy="6.9" r="0.9" className="fill-current stroke-none" />
      </svg>
    ),
  },
  {
    label: 'TikTok',
    href: '#tiktok',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M16.6 5.8A4.2 4.2 0 0 1 15.6 3h-2.8v11.6a2.3 2.3 0 1 1-1.6-2.2V9.5a5.1 5.1 0 1 0 4.4 5V9.1a6.9 6.9 0 0 0 3.9 1.2V7.5a4.2 4.2 0 0 1-2.9-1.7z" />
      </svg>
    ),
  },
]

function AppStoreBadge() {
  return (
    <a
      href="#app-store"
      aria-label="Download on the App Store"
      className="inline-flex h-[46px] w-[152px] items-center gap-2.5 rounded-lg bg-black px-3.5 text-white transition hover:bg-slate-800"
    >
      <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 fill-current" aria-hidden="true">
        <path d="M16.4 12.6c0-2 1.6-3 1.7-3.1-.9-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7s-1.6-.7-2.6-.7c-1.3 0-2.6.8-3.3 2-1.4 2.4-.4 6 1 8 .7 1 1.5 2 2.5 2s1.4-.6 2.6-.6 1.5.6 2.6.6 1.8-1 2.4-2c.8-1.1 1.1-2.2 1.1-2.2-.1-.1-2.1-.8-2.1-3.1zM14.4 6.6c.6-.7 1-1.7.9-2.6-.8 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.5 1 .1 1.9-.5 2.5-1.2z" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-[9px] font-medium tracking-wide text-slate-200">
          Download on the
        </span>
        <span className="mt-0.5 text-[15px] font-semibold tracking-tight">
          App Store
        </span>
      </span>
    </a>
  )
}

function GooglePlayBadge() {
  return (
    <a
      href="#google-play"
      aria-label="Get it on Google Play"
      className="inline-flex h-[46px] w-[152px] items-center gap-2.5 rounded-lg bg-black px-3.5 text-white transition hover:bg-slate-800"
    >
      <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
        <path fill="#00d2ff" d="M3.6 2.7c-.2.3-.4.7-.4 1.2v16.2c0 .5.2.9.4 1.2l.1.1 9.1-9.1v-.2L3.7 2.6l-.1.1z" />
        <path fill="#00f076" d="M15.8 15.3l-3-3v-.2l3-3 .1.1 3.6 2c1 .6 1 1.5 0 2.1l-3.6 2h-.1z" />
        <path fill="#ff3a44" d="M15.9 15.2l-3.1-3.1-9.2 9.2c.3.4.9.4 1.6 0l10.7-6.1z" />
        <path fill="#ffce00" d="M15.9 8.8L5.2 2.7c-.7-.4-1.3-.4-1.6 0l9.2 9.2 3.1-3.1z" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-[8.5px] font-medium tracking-wider text-slate-200 uppercase">
          Get it on
        </span>
        <span className="mt-0.5 text-[14px] font-semibold tracking-tight">
          Google Play
        </span>
      </span>
    </a>
  )
}

export default function Footer() {
  return (
    <footer className="bg-[#f5f7fb] text-slate-700">
      <div className="mx-auto max-w-[1440px] px-4 pt-14 pb-10 sm:px-6 lg:px-8 lg:pt-16">
        {/* Top 4-column grid */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {topFooterColumns.map((column) => (
            <div key={column.heading}>
              <h2 className="font-display text-[17px] font-bold text-slate-900">
                {column.heading}
              </h2>
              <ul className="mt-3.5 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-[13.5px] text-slate-700 transition hover:text-[#0056D2] hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom row: LearnNest, Community, More + App store badges */}
        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {bottomFooterColumns.map((column) => (
            <div key={column.heading}>
              <h2 className="font-display text-[17px] font-bold text-slate-900">
                {column.heading}
              </h2>
              <ul className="mt-3.5 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-[13.5px] text-slate-700 transition hover:text-[#0056D2] hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="flex flex-col items-start gap-4 lg:pt-1">
            <AppStoreBadge />
            <GooglePlayBadge />
          </div>
        </div>

        {/* Copyright bar & social icons */}
        <div className="mt-14 flex flex-col items-start justify-between gap-5 border-t border-slate-200 pt-7 sm:flex-row sm:items-center lg:mt-16">
          <p className="text-[13px] text-slate-600">
            © 2026 LearnNest. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-white transition hover:bg-[#0056D2]"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
