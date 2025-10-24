import Image from "next/image";
import Link from "next/link";
import { internships } from "@/data/internships";
import { InternshipCard } from "@/components/InternshipCard";

const stats = [
  { label: "Disciplines", value: "10 programs" },
  { label: "Mentors", value: "45+ experts" },
  { label: "Global cohorts", value: "28 countries" },
  { label: "Offer rate", value: "82% return" }
];

const timeline = [
  {
    title: "Discover",
    time: "Week 0",
    description:
      "Join info sessions, explore tracks, and attend portfolio/technical prep labs.",
    action: "Reserve a seat in a live Q&A."
  },
  {
    title: "Apply",
    time: "Weeks 1-2",
    description:
      "Submit resume, showcase your proudest project, and pick preferred mentorship pods.",
    action: "Download the application workbook."
  },
  {
    title: "Collaborate",
    time: "Weeks 3-10",
    description:
      "Sprint alongside engineers, designers, and product leaders on real roadmap deliverables.",
    action: "Weekly demo day feedback loops."
  },
  {
    title: "Launch",
    time: "Weeks 11-12",
    description:
      "Present impact report to executive panel, capture references, and convert to full-time offer.",
    action: "Get paired with a career coach."
  }
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#F4EEE0] via-white to-[#E2F1FF]">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-shine opacity-50" aria-hidden />
        <div className="mx-auto flex max-w-6xl flex-col gap-14 px-6 pb-16 pt-24 sm:pt-32">
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.1fr,1fr]">
            <div className="space-y-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-semibold text-brand-blue shadow-sm">
                Elevate Internship Studio | Summer & Fall 2024
              </span>
              <h1 className="font-sora text-5xl font-bold leading-tight text-slate-900 sm:text-6xl">
                Choose the internship that accelerates your career momentum.
              </h1>
              <p className="text-lg text-slate-600 sm:text-xl">
                We built mentor-led programs across 10 career tracks so you can
                plan your growth, learn in public, and ship impactful work
                alongside industry leaders.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="#internships"
                  className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:bg-brand-blue"
                >
                  Explore internships
                </Link>
                <Link
                  href="#journey"
                  className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand-blue hover:text-brand-blue"
                >
                  View application journey
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-brand-blue/30 via-brand-mint/30 to-transparent blur-3xl" />
              <div className="relative flex flex-col gap-6 rounded-3xl bg-white/90 p-6 shadow-xl ring-1 ring-white/80 sm:p-10">
                <Image
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80"
                  alt="Students collaborating on laptops"
                  width={620}
                  height={440}
                  className="h-64 w-full rounded-2xl object-cover"
                  priority
                />
                <div className="space-y-4">
                  <h2 className="font-sora text-2xl font-semibold text-slate-900">
                    Mentor-led squads with real product missions
                  </h2>
                  <p className="text-slate-600">
                    Every intern joins a high-trust squad, pairs with a dedicated
                    mentor, and owns business-critical project milestones.
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-sm font-semibold text-slate-700"
                      >
                        <p className="text-xs uppercase tracking-wide text-slate-400">
                          {stat.label}
                        </p>
                        <p className="mt-1 text-lg text-slate-900">
                          {stat.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="internships"
        className="mx-auto max-w-6xl px-6 pb-24 pt-10 sm:pt-16"
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-sora text-4xl font-semibold text-slate-900">
              10 specialized internship tracks
            </h2>
            <p className="mt-3 max-w-2xl text-lg text-slate-600">
              Each program blends mentor hours, capstone challenges, and career
              coaching designed to help you graduate with a portfolio that
              resonates with hiring managers.
            </p>
          </div>
          <Link
            href="#journey"
            className="inline-flex items-center gap-2 rounded-full border border-slate-900 px-5 py-3 text-sm font-semibold text-slate-900 transition hover:border-brand-blue hover:text-brand-blue"
          >
            Download program guide
            <span aria-hidden>{"->"}</span>
          </Link>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {internships.map((internship, index) => (
            <InternshipCard key={internship.id} internship={internship} index={index} />
          ))}
        </div>
      </section>

      <section
        id="journey"
        className="relative isolate overflow-hidden bg-slate-900 py-24"
      >
        <div className="absolute inset-y-0 left-1/2 w-[40rem] -translate-x-1/2 rotate-45 bg-gradient-to-tr from-brand-blue/40 via-brand-mint/20 to-transparent opacity-80 blur-3xl" />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-6 text-white">
          <div className="max-w-2xl space-y-4">
            <h2 className="font-sora text-4xl font-semibold">
              Your journey from application to offer
            </h2>
            <p className="text-slate-200">
              We designed a clear playbook so you always know what&apos;s next.
              From discovery to launch, you&apos;ll receive actionable feedback
              and career coaching every step of the way.
            </p>
          </div>

          <ol className="grid gap-8 md:grid-cols-2">
            {timeline.map((stage) => (
              <li
                key={stage.title}
                className="glass-card flex h-full flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl shadow-black/20"
              >
                <div className="flex items-center justify-between gap-4 text-sm uppercase tracking-wide text-brand-mint">
                  <span>{stage.title}</span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-100">
                    {stage.time}
                  </span>
                </div>
                <p className="text-lg font-semibold text-white">
                  {stage.description}
                </p>
                <p className="mt-auto text-sm text-slate-200">{stage.action}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-5xl gap-12 px-6 lg:grid-cols-[1.2fr,1fr] lg:items-center">
          <div className="space-y-6">
            <h2 className="font-sora text-4xl font-semibold text-slate-900">
              Ready to find the internship that fits your superpower?
            </h2>
            <p className="text-lg text-slate-600">
              Submit a single application to rank your top internship tracks.
              Our admissions team will evaluate your strengths, match you with a
              mentor pod, and schedule your runway session within 72 hours.
            </p>
            <ul className="grid gap-4 text-sm text-slate-600 sm:grid-cols-2">
              <li className="rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 font-semibold">
                Mentor matching with senior leaders
              </li>
              <li className="rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 font-semibold">
                Capstone project built from real roadmap
              </li>
              <li className="rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 font-semibold">
                Weekly career navigation labs
              </li>
              <li className="rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 font-semibold">
                Offer conversion coaching and prep
              </li>
            </ul>
            <div className="flex flex-wrap gap-4">
              <Link
                href="https://forms.gle/"
                className="inline-flex items-center justify-center rounded-full bg-brand-blue px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-blue/30 transition hover:bg-brand-mint hover:text-slate-900"
              >
                Start application
              </Link>
              <Link
                href="mailto:internships@elevate.studio"
                className="inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-brand-blue transition hover:text-slate-900"
              >
                Ask the team
              </Link>
            </div>
          </div>
          <div className="relative order-first h-80 overflow-hidden rounded-3xl bg-slate-900 text-white shadow-2xl shadow-slate-900/30 lg:order-last">
            <Image
              src="https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=800&q=80"
              alt="Student presenting to a team"
              fill
              className="object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-slate-900/30 to-transparent" />
            <div className="relative flex h-full flex-col justify-end gap-3 p-8">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-300">
                Impact spotlight
              </p>
              <p className="text-lg font-semibold text-white">
                "I joined the Applied AI track and shipped a recommendation model
                that now serves 1M+ users. The mentorship was unmatched."
              </p>
              <p className="text-sm text-slate-300">- Priya, Applied AI Intern</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
