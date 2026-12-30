import { Link } from 'react-router-dom'
import logoMark from '../assets/learnnest-mark.svg'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <img src={logoMark} alt="LearnNest logo" className="h-7 w-7" />
          <div>
            <p className="font-display text-sm font-bold text-slate-900">LearnNest</p>
            <p className="text-xs text-slate-500">
              Starter project built with React, Vite, Tailwind CSS v4 &amp; Capacitor-ready routing.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-5 text-sm text-slate-600">
          <Link to="/" className="transition hover:text-brand-600">Home</Link>
          <Link to="/courses" className="transition hover:text-brand-600">Courses</Link>
          <Link to="/my-learning" className="transition hover:text-brand-600">My Learning</Link>
        </div>
      </div>
    </footer>
  )
}
