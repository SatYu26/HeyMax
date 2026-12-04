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
  Depends: "bg-slate-100 text-slate-700 ring-slate-200",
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
    <div className="mx-auto max-w-6xl px-6">
      <section className="grid items-start gap-12 py-20 sm:py-28 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-center">
        <div>
          <p className="text-sm font-medium uppercase tracking-wider text-indigo-600">
            Prepared for the HeyMax engineering conversation
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Hi, I&apos;m {profile.name}. I ship reliable fintech, rewards and
            travel systems, end to end.
          </h1>
          <p className="mt-4 text-sm font-medium text-slate-500">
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
              className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-700"
            >
              Explore the projects
            </Link>
            <Link
              href="#homework"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              I did the reading
            </Link>
            <Link
              href="#confession"
              className="rounded-lg px-4 py-2.5 text-sm font-medium text-slate-500 hover:text-slate-900"
            >
              Yes, this is a bit much ↓
            </Link>
            {links.map(([key, href]) => (
              <a
                key={key}
                href={key === "email" ? `mailto:${href}` : href}
                target={key === "email" ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {linkLabels[key]}
              </a>
            ))}
          </div>
        </div>
        <figure
          className="mx-auto w-full max-w-sm lg:mx-0 lg:max-w-none"
          style={{ alignSelf: "center" }}
        >
          <Image
            src="/images/dreaming-of-heymax-adventures.png"
            alt="Dreaming of HeyMax adventures"
            width={1199}
            height={1312}
            sizes="(min-width: 1024px) 360px, 384px"
            loading="eager"
            className="h-auto w-full rounded-3xl border border-slate-200 shadow-lg"
          />
          <figcaption className="mt-3 text-center text-sm text-slate-500">
            Dreaming of HeyMax adventures, one Max Mile at a time.
          </figcaption>
        </figure>
      </section>

      <section id="projects" className="scroll-mt-20 pb-20">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Three systems, three different engineering problems
        </h2>
        <p className="mt-3 max-w-3xl text-slate-600">
          Each project covers the architecture, the main workflows and the
          technical decisions and trade-offs behind them. I&apos;ve prepared all
          three in depth, so we can start wherever is most interesting to you.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-lg"
            >
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                {project.domain}
              </p>
              <h3 className="mt-3 text-xl font-semibold text-slate-900">
                {project.name}
              </h3>
              <p className="mt-1 text-sm text-slate-500">{project.subtitle}</p>
              <p className="mt-4 flex-1 text-slate-700">{project.context}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.highlights.map((h) => (
                  <li
                    key={h}
                    className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-700"
                  >
                    {h}
                  </li>
                ))}
              </ul>
              <span className="mt-6 text-sm font-medium text-indigo-600 group-hover:text-indigo-800">
                Explore the system design →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section
        id="fit"
        className="scroll-mt-20 border-t border-slate-200 py-20"
      >
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Why I&apos;d be a good fit for HeyMax
        </h2>
        <p className="mt-3 max-w-3xl text-slate-600">
          HeyMax is looking for hands-on engineers who turn ambiguous product
          ideas into reliable systems, use AI tools well, and own the outcome.
          Here&apos;s how that maps to my work, with fintech and rewards
          experience as a bonus.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {fit.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-6"
            >
              <h3 className="font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-2 leading-7 text-slate-600">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="homework"
        className="scroll-mt-20 border-t border-slate-200 py-20"
      >
        <p className="text-sm font-medium uppercase tracking-wider text-indigo-600">
          I did the reading
        </p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">
          Notes from MaxOS and First time CTO
        </h2>
        <p className="mt-3 max-w-3xl text-slate-600">{homework.intro}</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {homework.notes.map((note) => (
            <figure
              key={note.source}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6"
            >
              <figcaption className="text-xs font-medium uppercase tracking-wider text-slate-500">
                {note.source}
              </figcaption>
              <blockquote className="mt-3 border-l-2 border-indigo-300 pl-3 font-medium text-slate-900">
                &ldquo;{note.quote}&rdquo;
              </blockquote>
              <p className="mt-4 leading-7 text-slate-600">{note.takeaway}</p>
            </figure>
          ))}
        </div>

        <div id="worth-it" className="mt-16 scroll-mt-20">
          <h3 className="text-xl font-semibold tracking-tight text-slate-900">
            &ldquo;Is this worth it?&rdquo; My own designs, reviewed at HeyMax
            scale
          </h3>
          <p className="mt-2 max-w-3xl text-slate-600">
            The project pages show the designs as they were built. If I were
            building them again at HeyMax&apos;s size, this is what I&apos;d
            keep and what I&apos;d cut.
          </p>
          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            {worthIt.map((row) => (
              <div
                key={row.mechanism}
                className="grid gap-3 border-b border-slate-100 p-5 last:border-b-0 sm:grid-cols-[1fr_auto_2fr] sm:items-start sm:gap-6"
              >
                <div>
                  <p className="font-medium text-slate-900">{row.mechanism}</p>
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
          <h3 className="text-xl font-semibold tracking-tight text-slate-900">
            This candidacy, as seen on the Autopilot board
          </h3>
          <p className="mt-2 font-mono text-sm text-slate-500">
            {autopilot.ticket}
          </p>
          <ol className="mt-6 grid gap-3 sm:grid-cols-5">
            {autopilot.columns.map((col) => {
              const active = col.state === autopilot.current;
              return (
                <li
                  key={col.state}
                  className={`rounded-xl border p-4 text-sm ${
                    active
                      ? "border-indigo-400 bg-indigo-50 shadow-sm"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <p
                    className={`font-semibold ${active ? "text-indigo-700" : "text-slate-900"}`}
                  >
                    {col.state}
                    {active && (
                      <span className="ml-2 inline-block h-2 w-2 animate-pulse rounded-full bg-indigo-500 align-middle" />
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
        className="scroll-mt-20 border-t border-slate-200 py-20"
      >
        <div className="flex flex-col gap-10 rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-amber-50 p-8 sm:flex-row sm:items-center sm:p-10">
          <div className="flex-1">
            <p className="text-sm font-medium uppercase tracking-wider text-indigo-600">
              A small confession
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">
              {confession.title}
            </h2>
            <div className="mt-4 max-w-3xl space-y-3 leading-7 text-slate-700">
              {confession.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <ul className="mt-6 space-y-2 text-sm text-slate-600">
              {confession.facts.map((fact) => (
                <li key={fact} className="flex gap-2">
                  <span aria-hidden>✦</span>
                  {fact}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <SneezeButton />
            </div>
          </div>
          <figure
            className="mx-auto"
            style={{ width: 200, maxWidth: "100%", flexShrink: 0 }}
          >
            <Image
              src="/images/trade-offs-scale-and-kafka.png"
              alt="Trade-offs, scale, and Kafka"
              width={1024}
              height={1536}
              sizes="200px"
              className="h-auto w-full rounded-2xl border border-slate-200 shadow-md"
            />
          </figure>
        </div>
      </section>
    </div>
  );
}
