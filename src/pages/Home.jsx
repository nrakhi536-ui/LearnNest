import { ArrowRight, Award, BookOpenCheck, Compass, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import CourseCard from '../components/CourseCard'
import courses from '../data/courses.json'

const highlights = [
  { icon: BookOpenCheck, label: 'Structured Courses', value: `${courses.length} starter courses` },
  { icon: Users, label: 'Active Learners', value: '438k+ enrolled' },
  { icon: Award, label: 'Certificates', value: 'Shareable credentials' },
]

export default function Home() {
  return (
    <div>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Learn without limits
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Build job-ready skills with guided courses, structured syllabi, and
              hands-on projects — all in one focused workspace.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/courses"
                id="hero-explore-courses"
                className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
              >
                <Compass className="h-4 w-4" />
                Explore Courses
              </Link>
              <Link
                to="/my-learning"
                id="hero-my-learning"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                Go to My Learning
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {highlights.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">{label}</p>
                  <p className="text-sm font-semibold text-slate-900">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Featured courses
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Loaded directly from <code className="rounded bg-slate-200/70 px-1.5 py-0.5 text-xs">src/data/courses.json</code>.
            </p>
          </div>
          <Link
            to="/courses"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition hover:text-brand-700"
          >
            View all courses
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>
    </div>
  )
}
