import { Internship } from "@/data/internships";
import { CalendarDaysIcon, MapPinIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

const highlightColors = [
  "bg-blue-50 text-blue-700",
  "bg-emerald-50 text-emerald-700",
  "bg-orange-50 text-orange-700"
];

type Props = {
  internship: Internship;
  index: number;
};

export function InternshipCard({ internship, index }: Props) {
  return (
    <article className="group flex h-full flex-col gap-6 rounded-3xl border border-slate-200/70 bg-white/90 p-8 shadow-card transition hover:-translate-y-1 hover:shadow-xl">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center rounded-full border border-brand-blue/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-blue">
            Track {index + 1}
          </span>
          <h3 className="mt-4 font-sora text-2xl font-semibold text-slate-900">
            {internship.title}
          </h3>
        </div>
        <div className="flex flex-col items-end text-right text-sm text-slate-500">
          <span className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-wide text-slate-400">
            <CalendarDaysIcon className="h-4 w-4" /> Duration
          </span>
          <span className="mt-1 font-semibold text-slate-700">
            {internship.duration}
          </span>
        </div>
      </div>

      <p className="text-base text-slate-600">{internship.summary}</p>

      <div className="flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
          <MapPinIcon className="h-4 w-4 text-brand-blue" />
          {internship.mode}
        </span>
        <span className="inline-flex items-center rounded-full bg-brand-blue/10 px-3 py-1 text-sm font-medium text-brand-blue">
          {internship.focus}
        </span>
        <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
          Apply by {internship.applicationDeadline}
        </span>
      </div>

      <ul className="space-y-2 text-sm text-slate-600">
        {internship.highlights.map((item, idx) => (
          <li
            key={item}
            className={`inline-flex w-full items-center gap-2 rounded-2xl px-4 py-2 font-medium ${highlightColors[idx % highlightColors.length]}`}
          >
            <span className="text-lg">-</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex items-center justify-between pt-2">
        <div className="flex flex-wrap gap-2">
          {internship.tools.map((tool) => (
            <span
              key={tool}
              className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs uppercase tracking-wide text-slate-500"
            >
              {tool}
            </span>
          ))}
        </div>

        <Link
          href={`/apply/${internship.id}`}
          className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition group-hover:bg-brand-blue"
        >
          View brief
          <span aria-hidden className="transition group-hover:translate-x-1">
            {"->"}
          </span>
        </Link>
      </div>
    </article>
  );
}
