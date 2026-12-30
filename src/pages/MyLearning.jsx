import { BookOpen, Compass } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function MyLearning() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        My Learning
      </h1>
      <p className="mt-2 text-slate-600">
        Track enrolled courses, progress milestones, and earned certificates here.
      </p>

      <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
          <BookOpen className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-lg font-semibold text-slate-900">
          No courses saved yet
        </h2>
        <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
          This starter view is ready to connect to persistent state, localStorage,
          or a backend API as LearnNest grows.
        </p>
        <Link
          to="/courses"
          id="my-learning-browse-btn"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          <Compass className="h-4 w-4" />
          Browse courses
        </Link>
      </div>
    </div>
  )
}
