import {
  BarChart3,
  Briefcase,
  Cloud,
  Code2,
  Clock,
  Cpu,
  Palette,
  Star,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const accentStyles = {
  blue: 'from-blue-600 to-blue-800',
  teal: 'from-teal-600 to-cyan-800',
  amber: 'from-amber-500 to-orange-700',
  indigo: 'from-indigo-600 to-slate-800',
  slate: 'from-slate-600 to-slate-900',
  emerald: 'from-emerald-600 to-teal-800',
}

const categoryIcons = {
  'Web Development': Code2,
  'Data Science': BarChart3,
  Design: Palette,
  'AI & Machine Learning': Cpu,
  'Cloud & DevOps': Cloud,
  Business: Briefcase,
}

export default function CourseCard({ course }) {
  const Icon = categoryIcons[course.category] || Code2
  const gradient = accentStyles[course.accent] || accentStyles.blue

  return (
    <Link
      to={`/courses/${course.slug}`}
      id={`course-card-${course.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div
        className={`relative flex h-36 items-end justify-between bg-gradient-to-br ${gradient} p-4 text-white`}
      >
        <span className="rounded-md bg-white/15 px-2.5 py-1 text-xs font-medium backdrop-blur-sm">
          {course.category}
        </span>
        <div className="rounded-xl bg-white/15 p-2.5 backdrop-blur-sm transition group-hover:scale-105">
          <Icon className="h-6 w-6 text-white" />
        </div>
        {course.badge && (
          <span className="absolute top-3 left-3 rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-900 shadow-sm">
            {course.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-medium text-slate-500">{course.provider}</p>
        <h3 className="mt-1 line-clamp-2 text-base font-semibold text-slate-900 transition group-hover:text-brand-600">
          {course.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-slate-600">
          {course.summary}
        </p>

        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {course.rating.toFixed(1)}
              <span className="font-normal text-slate-500">
                ({course.reviewCount.toLocaleString()})
              </span>
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-slate-400" />
              {course.level}
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
