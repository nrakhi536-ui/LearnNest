const lessonTemplates = [
  'Overview & Learning Objectives',
  'Core Concepts Explained',
  'Guided Walkthrough',
  'Hands-On Practice Exercise',
  'Real-World Case Study',
  'Common Pitfalls & Best Practices',
  'Quick Review & Next Steps',
  'Mini Project Lab',
]

export function getCourseModules(course) {
  if (!course || !Array.isArray(course.syllabus)) return []

  return course.syllabus.map((module) => {
    const count = Math.max(1, Number(module.lessons) || 1)
    const lessons = Array.from({ length: count }, (_, index) => {
      const lessonNumber = index + 1
      const template = lessonTemplates[index % lessonTemplates.length]
      const minutes = 6 + ((module.week * 3 + index * 5) % 14)

      return {
        id: `${course.slug}:w${module.week}:l${lessonNumber}`,
        week: module.week,
        moduleTitle: module.title,
        lessonNumber,
        title: `${lessonNumber}. ${template}`,
        duration: `${minutes} min`,
      }
    })

    return {
      week: module.week,
      title: module.title,
      lessons,
    }
  })
}

export function getCourseLessons(course) {
  return getCourseModules(course).flatMap((module) => module.lessons)
}
