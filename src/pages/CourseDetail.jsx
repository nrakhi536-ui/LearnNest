import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Star,
  Users,
} from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import courses from '../data/courses.json'

export default function CourseDetail() {
  const { slug } = useParams()
  const [enrolled, setEnrolled] = useState(false)

  const course = courses.find((item) => item.slug === slug)

  if (!course) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-slate-900">Course not found</h1>
        <p className="mt-2 text-slate-600">
          We could not find a course matching that address.
        </p>
        <Link
          to="/courses"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to courses
        </Link>
      </div>
    )
  }

  return (
    <div>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
          <Link
            to="/courses"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 transition hover:text-brand-700"
          >
            <ArrowLeft className="h-4 w-4" />
            All courses
          </Link>

          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-brand-600">
                {course.provider} · {course.category}
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                {course.title}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {course.summary}
              </p>
              <p className="mt-4 text-sm text-slate-600">
                Instructor: <span className="font-semibold text-slate-900">{course.instructor}</span>
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-slate-600">
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-900">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  {course.rating.toFixed(1)} ({course.reviewCount.toLocaleString()} reviews)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-slate-400" />
                  {course.enrolledCount.toLocaleString()} enrolled
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-slate-400" />
                  {course.duration}
                </span>
              </div>
            </div>

            <div className="w-full shrink-0 rounded-xl border border-slate-200 bg-slate-50 p-5 lg:w-72">
              <p className="text-sm font-semibold text-slate-900">
                {course.isFreeAudit ? 'Free to audit' : 'Guided program'}
              </p>
              <p className="mt-1 text-xs text-slate-600">
                {course.level} · {course.lessonsCount} lessons
              </p>
              <button
                type="button"
                id="enroll-course-button"
                onClick={() => setEnrolled(true)}
                className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                  enrolled
                    ? 'bg-emerald-600 text-white'
                    : 'bg-brand-600 text-white hover:bg-brand-700'
                }`}
              >
                {enrolled ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    Enrolled (starter state)
                  </>
                ) : (
                  'Enroll for free'
                )}
              </button>
              {course.certificate && (
                <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-slate-600">
                  <Award className="h-4 w-4 text-brand-600" />
                  Shareable certificate included
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold text-slate-900">Syllabus overview</h2>
            <div className="mt-4 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
              {course.syllabus.map((module) => (
                <div
                  key={module.week}
                  className="flex items-center justify-between gap-4 px-5 py-4"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-xs font-bold text-brand-600">
                      W{module.week}
                    </span>
                    <p className="text-sm font-semibold text-slate-900">
                      {module.title}
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs text-slate-500">
                    <BookOpen className="h-3.5 w-3.5" />
                    {module.lessons} lessons
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900">Skills you will build</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {course.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
