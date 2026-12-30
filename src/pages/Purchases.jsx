import { Compass, Receipt } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Purchases() {
  return (
    <div className="min-h-[calc(100vh-12rem)] bg-[#f5f7fb]">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          My Purchases
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          View your enrolled subscriptions, receipts, and certificate orders.
        </p>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#eef4fc] text-[#0056D2]">
            <Receipt className="h-7 w-7" />
          </div>
          <h2 className="mt-5 font-display text-xl font-bold text-slate-900">
            No purchases yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
            When you purchase a course, specialization, or LearnNest Plus subscription, your
            receipts and order history will appear right here.
          </p>
          <Link
            to="/courses"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#0056D2] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#00419E]"
          >
            <Compass className="h-4 w-4" />
            Browse courses
          </Link>
        </div>
      </div>
    </div>
  )
}
