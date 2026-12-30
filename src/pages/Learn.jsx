import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock,
  List,
  Pause,
  Play,
  Volume2,
  X,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useLearning } from '../context/LearningContext'
import courses from '../data/courses.json'
import { getCourseLessons, getCourseModules } from '../utils/courseLessons'

function SyllabusContent({
  modules,
  activeLessonId,
  expandedWeeks,
  onToggleWeek,
  onSelectLesson,
  isLessonCompleted,
}) {
  return (
    <div className="divide-y divide-slate-200">
      {modules.map((module) => {
        const isExpanded = expandedWeeks.includes(module.week)
        const completedInWeek = module.lessons.filter((lesson) =>
          isLessonCompleted(lesson.id)
        ).length

        return (
          <div key={module.week}>
            <button
              type="button"
              onClick={() => onToggleWeek(module.week)}
              aria-expanded={isExpanded}
              className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-slate-50"
            >
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-wide text-brand-600 uppercase">
                  Week {module.week}
                </p>
                <p className="mt-0.5 truncate text-sm font-semibold text-slate-900">
                  {module.title}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  {completedInWeek} / {module.lessons.length} completed
                </p>
              </div>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                  isExpanded ? 'rotate-180' : ''
                }`}
              />
            </button>

            {isExpanded && (
              <ul className="space-y-1 bg-slate-50/70 px-2 pb-3 pt-1">
                {module.lessons.map((lesson) => {
                  const isActive = lesson.id === activeLessonId
                  const done = isLessonCompleted(lesson.id)

                  return (
                    <li key={lesson.id}>
                      <button
                        type="button"
                        onClick={() => onSelectLesson(lesson.id)}
                        className={`flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition ${
                          isActive
                            ? 'bg-[#eef4fc] font-semibold text-[#0056D2]'
                            : 'text-slate-700 hover:bg-white'
                        }`}
                      >
                        {done ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        ) : (
                          <Circle
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isActive ? 'text-[#0056D2]' : 'text-slate-300'
                            }`}
                          />
                        )}
                        <span className="min-w-0 flex-1">
                          <span className="block leading-snug">{lesson.title}</span>
                          <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-normal text-slate-500">
                            <Clock className="h-3 w-3" />
                            {lesson.duration}
                          </span>
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default function Learn() {
  const { slug } = useParams()
  const {
    isLessonCompleted,
    toggleLessonComplete,
    getCourseProgress,
  } = useLearning()

  const course = courses.find((item) => item.slug === slug)
  const modules = useMemo(() => getCourseModules(course), [course])
  const lessons = useMemo(() => getCourseLessons(course), [course])

  const [activeLessonId, setActiveLessonId] = useState(null)
  const [expandedWeeks, setExpandedWeeks] = useState([1])
  const [isPlaying, setIsPlaying] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)

  if (!course) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-slate-900">Course not found</h1>
        <p className="mt-2 text-slate-600">
          We could not find a course to load for that address.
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

  const activeIndex = Math.max(
    0,
    lessons.findIndex((lesson) => lesson.id === activeLessonId)
  )
  const activeLesson = lessons[activeIndex] || lessons[0]
  const activeCompleted = activeLesson ? isLessonCompleted(activeLesson.id) : false
  const progress = getCourseProgress(course)

  const handleToggleWeek = (week) => {
    setExpandedWeeks((prev) =>
      prev.includes(week) ? prev.filter((item) => item !== week) : [...prev, week]
    )
  }

  const handleSelectLesson = (lessonId) => {
    const selected = lessons.find((lesson) => lesson.id === lessonId)
    setActiveLessonId(lessonId)
    setIsPlaying(false)
    setDrawerOpen(false)
    if (selected && !expandedWeeks.includes(selected.week)) {
      setExpandedWeeks((prev) => [...prev, selected.week])
    }
  }

  const goPrev = () => {
    if (activeIndex > 0) handleSelectLesson(lessons[activeIndex - 1].id)
  }

  const goNext = () => {
    if (activeIndex < lessons.length - 1) {
      handleSelectLesson(lessons[activeIndex + 1].id)
    }
  }

  return (
    <div className="bg-slate-50 pb-14">
      {/* Top course progress bar */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              to="/my-learning"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-brand-200 hover:text-[#0056D2]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              My Learning
            </Link>
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold text-slate-900 sm:text-base">
                {course.title}
              </p>
              <p className="truncate text-xs text-slate-500">
                {course.provider} · {course.instructor}
              </p>
            </div>
          </div>

          <div className="flex w-full items-center gap-3 sm:w-auto">
            <div className="flex-1 sm:w-44">
              <div className="flex items-center justify-between text-[11px] font-medium text-slate-600">
                <span>
                  {progress.completed} / {progress.total} lessons
                </span>
                <span className="font-bold text-slate-900">
                  {progress.percentage}%
                </span>
              </div>
              <div
                className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-200"
                role="progressbar"
                aria-valuenow={progress.percentage}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Course completion progress"
              >
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    progress.percentage === 100 ? 'bg-emerald-600' : 'bg-[#0056D2]'
                  }`}
                  style={{ width: `${progress.percentage}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              id="open-syllabus-drawer"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 shadow-xs transition hover:border-brand-200 hover:text-[#0056D2] lg:hidden"
            >
              <List className="h-4 w-4" />
              Syllabus
            </button>
          </div>
        </div>
      </div>

      {/* Main two-column learning workspace */}
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 pt-6 sm:px-6 lg:flex-row lg:items-start lg:px-8">
        {/* Video & lesson controls */}
        <div className="min-w-0 flex-1">
          {/* Responsive 16:9 video player placeholder */}
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-[#0d1f3c] to-[#001f5b] shadow-lg ring-1 ring-slate-900/10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#0056D2]/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl"
            />

            <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-blue-100 backdrop-blur-sm">
                  <BookOpen className="h-3.5 w-3.5" />
                  Week {activeLesson?.week} · {activeLesson?.moduleTitle}
                </span>
                <span className="rounded-full bg-black/30 px-2.5 py-1 text-xs font-medium text-slate-200 backdrop-blur-sm">
                  {activeLesson?.duration}
                </span>
              </div>

              <div className="flex flex-col items-center text-center">
                <button
                  type="button"
                  aria-label={isPlaying ? 'Pause lesson preview' : 'Play lesson preview'}
                  onClick={() => setIsPlaying((prev) => !prev)}
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#0056D2] shadow-xl transition hover:scale-105 hover:bg-blue-50 sm:h-20 sm:w-20"
                >
                  {isPlaying ? (
                    <Pause className="h-7 w-7 sm:h-8 sm:w-8" />
                  ) : (
                    <Play className="ml-1 h-7 w-7 sm:h-8 sm:w-8" />
                  )}
                </button>
                <p className="mt-4 max-w-xl font-display text-base font-bold text-white sm:text-xl">
                  {activeLesson?.title}
                </p>
                <p className="mt-1 text-xs text-blue-200/90 sm:text-sm">
                  {isPlaying
                    ? 'Playing placeholder preview · Click to pause'
                    : 'Interactive lesson preview placeholder'}
                </p>
              </div>

              {/* Video control bar */}
              <div className="space-y-2">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                  <div
                    className={`h-full rounded-full bg-[#38bdf8] transition-all duration-500 ${
                      isPlaying ? 'w-2/5' : activeCompleted ? 'w-full' : 'w-[8%]'
                    }`}
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-slate-200">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setIsPlaying((prev) => !prev)}
                      className="inline-flex items-center gap-1 transition hover:text-white"
                    >
                      {isPlaying ? (
                        <Pause className="h-3.5 w-3.5" />
                      ) : (
                        <Play className="h-3.5 w-3.5" />
                      )}
                      {isPlaying ? 'Pause' : 'Play'}
                    </button>
                    <Volume2 className="h-3.5 w-3.5 opacity-80" />
                  </div>
                  <span>
                    Lesson {activeIndex + 1} of {lessons.length}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Lesson details & Mark as Complete toggle */}
          <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)] sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-wide text-brand-600 uppercase">
                  Week {activeLesson?.week} · {activeLesson?.moduleTitle}
                </p>
                <h1 className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl">
                  {activeLesson?.title}
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                  Follow along with this lesson from <strong>{course.title}</strong>. Mark it
                  complete when you finish to update your progress bar in My Learning.
                </p>
              </div>

              <button
                type="button"
                id="mark-lesson-complete-btn"
                onClick={() =>
                  activeLesson && toggleLessonComplete(activeLesson.id, course.slug)
                }
                aria-pressed={activeCompleted}
                className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                  activeCompleted
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-[#0056D2] text-white hover:bg-[#00419E]'
                }`}
              >
                {activeCompleted ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    Completed
                  </>
                ) : (
                  <>
                    <Circle className="h-4 w-4" />
                    Mark as Complete
                  </>
                )}
              </button>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={goPrev}
                disabled={activeIndex === 0}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </button>
              <button
                type="button"
                onClick={goNext}
                disabled={activeIndex >= lessons.length - 1}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next lesson
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Syllabus Sidebar */}
        <aside
          aria-label="Course syllabus"
          className="hidden w-96 shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)] lg:block"
        >
          <div className="border-b border-slate-200 px-4 py-3.5">
            <h2 className="font-display text-sm font-bold text-slate-900">
              Course Syllabus
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              {modules.length} weeks · {lessons.length} lessons
            </p>
          </div>
          <div className="max-h-[calc(100vh-14rem)] overflow-y-auto">
            <SyllabusContent
              modules={modules}
              activeLessonId={activeLesson?.id}
              expandedWeeks={expandedWeeks}
              onToggleWeek={handleToggleWeek}
              onSelectLesson={handleSelectLesson}
              isLessonCompleted={isLessonCompleted}
            />
          </div>
        </aside>
      </div>

      {/* Mobile Collapsible Syllabus Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Course syllabus"
        >
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-[1px]"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-full max-w-xs flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3.5">
              <div>
                <h2 className="font-display text-sm font-bold text-slate-900">
                  Course Syllabus
                </h2>
                <p className="text-xs text-slate-500">
                  {progress.completed} / {progress.total} completed
                </p>
              </div>
              <button
                type="button"
                aria-label="Close syllabus drawer"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <SyllabusContent
                modules={modules}
                activeLessonId={activeLesson?.id}
                expandedWeeks={expandedWeeks}
                onToggleWeek={handleToggleWeek}
                onSelectLesson={handleSelectLesson}
                isLessonCompleted={isLessonCompleted}
              />
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}
