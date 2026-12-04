import Image from "next/image";
import Link from "next/link";
import { SneezeButton } from "@/components/SneezeButton";
import {
  autopilot,
  confession,
  fit,
  homework,
  profile,
  worthIt,
} from "@/content/profile";
import { projects } from "@/content/projects";

const verdictStyles: Record<string, string> = {
  Keep: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Trim: "bg-amber-50 text-amber-700 ring-amber-200",
  Depends: "bg-max-100 text-max-600 ring-max-200",
};

const linkLabels: Record<keyof typeof profile.links, string> = {
  email: "Email",
  linkedin: "LinkedIn",
  github: "GitHub",
  resume: "Résumé",
};

export default function Home() {
  const links = Object.entries(profile.links).filter(([, href]) => href) as [
    keyof typeof profile.links,
    string,
  ][];

  return (
    <div>
      <section className="relative overflow-hidden bg-max-hero">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-max-400/25 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-max-sun-light/30 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-6xl items-start gap-12 px-6 py-20 sm:py-28 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-max-500 shadow-sm ring-1 ring-max-200 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-max-sun" />
              Prepared for the HeyMax engineering conversation
            </p>
            <h1 className="mt-5 max-w-3xl text-4xl font-bold tracking-tight text-max-900 sm:text-5xl">
              Hi, I&apos;m{" "}
              <span className="text-max-gradient">{profile.name}</span>. I ship
              reliable fintech, rewards and travel systems, end to end.
            </h1>
            <p className="mt-4 text-sm font-semibold text-max-600">
              {profile.headline}
            </p>
            <div className="mt-6 max-w-3xl space-y-4 text-lg leading-8 text-slate-600">
              {profile.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="#projects"
                className="bg-max-brand rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-max-500/30 transition hover:-translate-y-0.5 hover:shadow-max-500/40"
              >
                Explore the projects
              </Link>
              <Link
                href="#homework"
                className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-max-900 ring-1 ring-max-200 transition hover:bg-max-50 hover:ring-max-400"
              >
                I did the reading
              </Link>
              <Link
                href="#confession"
                className="rounded-full px-4 py-2.5 text-sm font-medium text-max-600 hover:text-max-900"
              >
                Yes, this is a bit much ↓
              </Link>
              {links.map(([key, href]) => (
                <a
                  key={key}
                  href={key === "email" ? `mailto:${href}` : href}
                  target={key === "email" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-max-900 ring-1 ring-max-200 transition hover:bg-max-50 hover:ring-max-400"
                >
                  {linkLabels[key]}
                </a>
              ))}
            </div>
          </div>
          <figure
            className="relative mx-auto w-full max-w-sm lg:mx-0 lg:max-w-none"
            style={{ alignSelf: "center" }}
          >
            <div
              aria-hidden
              className="bg-max-brand absolute -inset-3 rounded-[2rem] opacity-30 blur-2xl"
            />
            <Image
              src="/images/dreaming-of-heymax-adventures.png"
              alt="Dreaming of HeyMax adventures"
              width={1199}
              height={1312}
              sizes="(min-width: 1024px) 360px, 384px"
              loading="eager"
              className="relative h-auto w-full rounded-3xl shadow-2xl shadow-max-500/20 ring-4 ring-white"
            />
            <figcaption className="relative mt-4 text-center text-sm font-medium text-max-600">
              Dreaming of HeyMax adventures, one Max Mile at a time.
            </figcaption>
          </figure>
        </div>
      </section>

      <section
        id="projects"
        className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20"
      >
        <p className="text-sm font-semibold uppercase tracking-wider text-max-500">
          Projects
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-max-900">
          Three systems, three different engineering problems
        </h2>
        <p className="mt-3 max-w-3xl text-slate-600">
          Each project covers the architecture, the main workflows and the
          technical decisions and trade-offs behind them. I&apos;ve prepared all
          three in depth, so we can start wherever is most interesting to you.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {projects.map((project, i) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group relative flex flex-col overflow-hidden rounded-2xl bg-white p-6 ring-1 ring-max-200 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-max-500/15 hover:ring-max-400"
            >
              <span
                aria-hidden
                className="bg-max-brand absolute inset-x-0 top-0 h-1"
              />
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wider text-max-500">
                  {project.domain}
                </p>
                <span className="grid h-8 w-8 place-items-center rounded-full bg-max-100 text-xs font-bold text-max-500">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-3 text-xl font-bold text-max-900">
                {project.name}
              </h3>
              <p className="mt-1 text-sm text-slate-500">{project.subtitle}</p>
              <p className="mt-4 flex-1 text-slate-700">{project.context}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.highlights.map((h) => (
                  <li
                    key={h}
                    className="rounded-full bg-max-100 px-2.5 py-1 text-xs font-medium text-max-600"
                  >
                    {h}
                  </li>
                ))}
              </ul>
              <span className="mt-6 text-sm font-semibold text-max-500 transition group-hover:translate-x-1 group-hover:text-max-600">
                Explore the system design →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section id="fit" className="bg-max-pastel scroll-mt-20 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-max-500">
            Why HeyMax
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-max-900">
            Why I&apos;d be a good fit for HeyMax
          </h2>
          <p className="mt-3 max-w-3xl text-slate-600">
            HeyMax is looking for hands-on engineers who turn ambiguous product
            ideas into reliable systems, use AI tools well, and own the outcome.
            Here&apos;s how that maps to my work, with fintech and rewards
            experience as a bonus.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {fit.map((item, i) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white/80 p-6 shadow-sm ring-1 ring-white backdrop-blur transition hover:shadow-lg hover:shadow-max-500/10"
              >
                <span className="bg-max-brand grid h-9 w-9 place-items-center rounded-xl text-sm font-bold text-white shadow-md shadow-max-500/30">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-bold text-max-900">{item.title}</h3>
                <p className="mt-2 leading-7 text-slate-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="homework"
        className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20"
      >
        <p className="text-sm font-semibold uppercase tracking-wider text-max-500">
          I did the reading
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-max-900">
          Notes from MaxOS and First time CTO
        </h2>
        <p className="mt-3 max-w-3xl text-slate-600">{homework.intro}</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {homework.notes.map((note) => (
            <figure
              key={note.source}
              className="flex flex-col rounded-2xl bg-white p-6 ring-1 ring-max-200 transition hover:ring-max-400"
            >
              <figcaption className="w-fit rounded-full bg-max-100 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-max-500">
                {note.source}
              </figcaption>
              <blockquote className="mt-4 border-l-4 border-max-400 pl-3 font-semibold text-max-900">
                &ldquo;{note.quote}&rdquo;
              </blockquote>
              <p className="mt-4 leading-7 text-slate-600">{note.takeaway}</p>
            </figure>
          ))}
        </div>

        <div id="worth-it" className="mt-16 scroll-mt-20">
          <h3 className="text-xl font-bold tracking-tight text-max-900">
            &ldquo;Is this worth it?&rdquo; My own designs, reviewed at HeyMax
            scale
          </h3>
          <p className="mt-2 max-w-3xl text-slate-600">
            The project pages show the designs as they were built. If I were
            building them again at HeyMax&apos;s size, this is what I&apos;d
            keep and what I&apos;d cut.
          </p>
          <div className="mt-6 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-max-200">
            {worthIt.map((row) => (
              <div
                key={row.mechanism}
                className="grid gap-3 border-b border-max-100 p-5 transition last:border-b-0 hover:bg-max-50 sm:grid-cols-[1fr_auto_2fr] sm:items-start sm:gap-6"
              >
                <div>
                  <p className="font-semibold text-max-900">{row.mechanism}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{row.project}</p>
                </div>
                <span
                  className={`w-fit rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${verdictStyles[row.verdict]}`}
                >
                  {row.verdict}
                </span>
                <p className="text-sm leading-6 text-slate-600">{row.reason}</p>
              </div>
            ))}
          </div>
        </div>

        <div id="autopilot" className="mt-16 scroll-mt-20">
          <h3 className="text-xl font-bold tracking-tight text-max-900">
            This candidacy, as seen on the Autopilot board
          </h3>
          <p className="mt-2 w-fit rounded-md bg-max-100 px-2 py-1 font-mono text-sm text-max-600">
            {autopilot.ticket}
          </p>
          <ol className="mt-6 grid gap-3 sm:grid-cols-5">
            {autopilot.columns.map((col) => {
              const active = col.state === autopilot.current;
              return (
                <li
                  key={col.state}
                  className={`rounded-xl p-4 text-sm ring-1 ${
                    active
                      ? "bg-max-100 shadow-lg shadow-max-500/15 ring-2 ring-max-400"
                      : "bg-white ring-max-200"
                  }`}
                >
                  <p
                    className={`font-semibold ${active ? "text-max-500" : "text-max-900"}`}
                  >
                    {col.state}
                    {active && (
                      <span className="ml-2 inline-block h-2 w-2 animate-pulse rounded-full bg-max-sun align-middle" />
                    )}
                  </p>
                  <p className="mt-2 leading-6 text-slate-600">{col.note}</p>
                </li>
              );
            })}
          </ol>
          <p className="mt-4 text-sm text-slate-500">
            No [URGENT] Slack DM needed. The spec is deliberately small, so the
            PR won&apos;t come back at 8,000 lines.
          </p>
        </div>
      </section>

      <section
        id="confession"
        className="mx-auto max-w-6xl scroll-mt-20 px-6 pb-24"
      >
        <div className="relative flex flex-col gap-10 overflow-hidden rounded-3xl bg-max-900 p-8 shadow-2xl shadow-max-900/30 sm:flex-row sm:items-center sm:p-10">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-max-400/40 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-max-sun/20 blur-3xl"
          />
          <div className="relative flex-1">
            <p className="text-sm font-semibold uppercase tracking-wider text-max-sun-light">
              A small confession
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white">
              {confession.title}
            </h2>
            <div className="mt-4 max-w-3xl space-y-3 leading-7 text-max-100/90">
              {confession.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <ul className="mt-6 space-y-2 text-sm text-max-200/80">
              {confession.facts.map((fact) => (
                <li key={fact} className="flex gap-2">
                  <span aria-hidden className="text-max-sun-light">
                    ✦
                  </span>
                  {fact}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <SneezeButton />
            </div>
          </div>
          <figure
            className="relative mx-auto"
            style={{ width: 200, maxWidth: "100%", flexShrink: 0 }}
          >
            <Image
              src="/images/trade-offs-scale-and-kafka.png"
              alt="Trade-offs, scale, and Kafka"
              width={1024}
              height={1536}
              sizes="200px"
              className="h-auto w-full rounded-2xl shadow-xl ring-4 ring-white/10"
            />
          </figure>
        </div>
      </section>
    </div>
  );
}
