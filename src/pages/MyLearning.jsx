import { ArrowRight, BookOpen, CheckCircle2, Clock, Compass } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLearning } from '../context/LearningContext'
import courses from '../data/courses.json'

const accentBars = {
  blue: 'from-blue-600 to-blue-800',
  teal: 'from-teal-600 to-cyan-800',
  amber: 'from-amber-500 to-orange-700',
  indigo: 'from-indigo-600 to-slate-900',
  slate: 'from-slate-700 to-slate-950',
  emerald: 'from-emerald-600 to-teal-800',
}

export default function MyLearning() {
  const { enrolledSlugs, getCourseProgress } = useLearning()

  const enrolledCourses = enrolledSlugs
    .map((slug) => courses.find((course) => course.slug === slug))
    .filter(Boolean)

  const completedCoursesCount = enrolledCourses.filter(
    (course) => getCourseProgress(course).percentage === 100
  ).length

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900">
            My Learning
          </h1>
          <p className="mt-2 text-slate-600">
            Track enrolled courses, progress milestones, and jump back into your lessons.
          </p>
        </div>

        {enrolledCourses.length > 0 && (
          <div className="flex items-center gap-4 text-sm text-slate-600">
            <span className="rounded-full bg-white px-3.5 py-1.5 font-medium ring-1 ring-slate-200">
              <strong className="font-bold text-slate-900">{enrolledCourses.length}</strong>{' '}
              {enrolledCourses.length === 1 ? 'course' : 'courses'} enrolled
            </span>
            <span className="rounded-full bg-emerald-50 px-3.5 py-1.5 font-medium text-emerald-700 ring-1 ring-emerald-200">
              <strong className="font-bold">{completedCoursesCount}</strong> completed
            </span>
          </div>
        )}
      </div>

      {enrolledCourses.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
            <BookOpen className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-slate-900">
            No courses saved yet
          </h2>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
            Enroll in any course from the catalog to track your lessons, progress bar,
            and completion status right here.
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
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {enrolledCourses.map((course) => {
            const { completed, total, percentage } = getCourseProgress(course)
            const isComplete = percentage === 100
            const barGradient = accentBars[course.accent] || accentBars.blue

            return (
              <article
                key={course.slug}
                id={`my-learning-card-${course.slug}`}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className={`h-2 w-full bg-gradient-to-r ${barGradient}`} />

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="truncate font-medium text-brand-600">
                      {course.provider}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 font-medium text-slate-600">
                      {course.level}
                    </span>
                  </div>

                  <Link
                    to={`/courses/${course.slug}`}
                    className="mt-2 font-display text-lg leading-snug font-bold text-slate-900 transition hover:text-[#0056D2]"
                  >
                    {course.title}
                  </Link>

                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-slate-500">
                    <Clock className="h-3.5 w-3.5" />
                    {course.duration}
                  </p>

                  {/* Progress section */}
                  <div className="mt-5 pt-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-800">
                        {isComplete ? (
                          <span className="inline-flex items-center gap-1 text-emerald-700">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Completed
                          </span>
                        ) : (
                          `${percentage}% complete`
                        )}
                      </span>
                      <span className="text-slate-500">
                        {completed} / {total} lessons
                      </span>
                    </div>

                    <div
                      className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100"
                      role="progressbar"
                      aria-valuenow={percentage}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${course.title} progress`}
                    >
                      <div
                        className={`h-full rounded-full transition-all duration-300 ease-out ${
                          isComplete ? 'bg-emerald-600' : 'bg-[#0056D2]'
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-auto pt-5">
                    <Link
                      to={`/learn/${course.slug}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0056D2] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#00419E]"
                    >
                      {isComplete ? 'Review Course' : 'Continue Learning'}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
