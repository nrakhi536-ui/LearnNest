import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { getCourseLessons } from '../utils/courseLessons'

const STORAGE_KEY = 'learnnest_learning_state_v1'

function loadInitialState() {
  if (typeof window === 'undefined') {
    return { enrolledSlugs: [], completedLessonIds: [] }
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return { enrolledSlugs: [], completedLessonIds: [] }
    const parsed = JSON.parse(raw)
    return {
      enrolledSlugs: Array.isArray(parsed.enrolledSlugs) ? parsed.enrolledSlugs : [],
      completedLessonIds: Array.isArray(parsed.completedLessonIds)
        ? parsed.completedLessonIds
        : [],
    }
  } catch {
    return { enrolledSlugs: [], completedLessonIds: [] }
  }
}

const LearningContext = createContext(null)

export function LearningProvider({ children }) {
  const [state, setState] = useState(loadInitialState)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Ignore storage quota or privacy-mode errors gracefully
    }
  }, [state])

  const enrollCourse = useCallback((slug) => {
    if (!slug) return
    setState((prev) => {
      if (prev.enrolledSlugs.includes(slug)) return prev
      return {
        ...prev,
        enrolledSlugs: [...prev.enrolledSlugs, slug],
      }
    })
  }, [])

  const isEnrolled = useCallback(
    (slug) => state.enrolledSlugs.includes(slug),
    [state.enrolledSlugs]
  )

  const toggleLessonComplete = useCallback((lessonId, courseSlug) => {
    if (!lessonId) return
    setState((prev) => {
      const exists = prev.completedLessonIds.includes(lessonId)
      const nextCompleted = exists
        ? prev.completedLessonIds.filter((id) => id !== lessonId)
        : [...prev.completedLessonIds, lessonId]

      const nextEnrolled =
        courseSlug && !prev.enrolledSlugs.includes(courseSlug)
          ? [...prev.enrolledSlugs, courseSlug]
          : prev.enrolledSlugs

      return {
        enrolledSlugs: nextEnrolled,
        completedLessonIds: nextCompleted,
      }
    })
  }, [])

  const isLessonCompleted = useCallback(
    (lessonId) => state.completedLessonIds.includes(lessonId),
    [state.completedLessonIds]
  )

  const getCourseProgress = useCallback(
    (course) => {
      const lessons = getCourseLessons(course)
      const total = lessons.length
      if (total === 0) return { completed: 0, total: 0, percentage: 0 }

      const completedSet = new Set(state.completedLessonIds)
      const completed = lessons.reduce(
        (count, lesson) => (completedSet.has(lesson.id) ? count + 1 : count),
        0
      )
      const percentage = Math.round((completed / total) * 100)
      return { completed, total, percentage }
    },
    [state.completedLessonIds]
  )

  const value = useMemo(
    () => ({
      enrolledSlugs: state.enrolledSlugs,
      completedLessonIds: state.completedLessonIds,
      enrollCourse,
      isEnrolled,
      toggleLessonComplete,
      isLessonCompleted,
      getCourseProgress,
    }),
    [
      state.enrolledSlugs,
      state.completedLessonIds,
      enrollCourse,
      isEnrolled,
      toggleLessonComplete,
      isLessonCompleted,
      getCourseProgress,
    ]
  )

  return (
    <LearningContext.Provider value={value}>
      {children}
    </LearningContext.Provider>
  )
}

export function useLearning() {
  const ctx = useContext(LearningContext)
  if (!ctx) {
    throw new Error('useLearning must be used inside a LearningProvider')
  }
  return ctx
}
