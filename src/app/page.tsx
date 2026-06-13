import Image from "next/image";
import Nav from "@/components/Nav";
import BootOverlay from "@/components/BootOverlay";
import Oscilloscope from "@/components/Oscilloscope";
import Schematic from "@/components/Schematic";
import Reveal from "@/components/Reveal";
import {
  MailIcon,
  PhoneIcon,
  PinIcon,
  GithubIcon,
  LinkedinIcon,
  ArrowIcon,
  ChipIcon,
} from "@/components/icons";
import {
  identity,
  telemetry,
  featured,
  projects,
  skillGroups,
  education,
  languages,
  activities,
} from "@/lib/content";

/* ----- small shared bits ----- */

function SectionHead({
  index,
  kicker,
  title,
}: {
  index: string;
  kicker: string;
  title: string;
}) {
  return (
    <div className="mb-10 flex items-end justify-between gap-6 border-b border-line pb-5">
      <div>
        <div className="eyebrow mb-3 flex items-center gap-2">
          <span className="text-faint">{index}</span>
          <span className="h-px w-8 bg-amberdim" />
          {kicker}
        </div>
        <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          {title}
        </h2>
      </div>
      <span className="hidden font-mono text-[0.7rem] tracking-[0.2em] text-faint sm:block">
        // {kicker.replace(/\s+/g, "_").toUpperCase()}
      </span>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <BootOverlay />
      <Nav />

      <main className="relative z-10">
        {/* ============================================================ HERO */}
        <section
          id="top"
          className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-5 pb-16 pt-[var(--nav-h)] sm:px-8"
        >
          <Oscilloscope />

          <div className="relative grid items-center gap-12 lg:grid-cols-[1.35fr_1fr]">
            {/* left — identity */}
            <div>
              <div className="eyebrow mb-6 flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="flex items-center gap-2">
                  <span className="dot" /> ONLINE
                </span>
                <span className="text-line">|</span>
                <span className="text-muted">{identity.location}</span>
                <span className="text-line">|</span>
                <span className="text-muted">LAT 36.80 · LON 10.18</span>
              </div>

              <h1 className="font-display text-[2.65rem] font-bold leading-[0.98] tracking-tight text-ink sm:text-6xl lg:text-[4.4rem]">
                Mohamed
                <br />
                Samir <span className="glow-amber">Hedhli</span>
              </h1>

              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-sm text-muted">
                <span className="text-ink">{identity.role}</span>
                {identity.specialities.map((s) => (
                  <span key={s} className="flex items-center gap-3">
                    <span className="text-amber">·</span>
                    {s}
                  </span>
                ))}
              </div>

              <p className="mt-7 max-w-xl text-[0.98rem] leading-relaxed text-muted">
                {identity.profile}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href="#mimi"
                  className="group flex items-center gap-2 bg-amber px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-void transition-colors hover:bg-ink"
                >
                  View Mimi Robot
                  <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#contact"
                  className="flex items-center gap-2 border border-line px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-amber hover:text-amber"
                >
                  Contact
                </a>
              </div>
            </div>

            {/* right — operator badge */}
            <div className="mx-auto w-full max-w-[20rem]">
              <div className="frame panel p-3">
                <span className="corner tl" />
                <span className="corner tr" />
                <span className="corner bl" />
                <span className="corner br" />

                <div className="mb-3 flex items-center justify-between font-mono text-[0.62rem] uppercase tracking-[0.18em] text-faint">
                  <span>ID · OPERATOR</span>
                  <span className="text-ok">VERIFIED</span>
                </div>

                <div className="relative overflow-hidden border border-line">
                  <Image
                    src="/samir.png"
                    alt="Portrait of Mohamed Samir Hedhli"
                    width={640}
                    height={640}
                    priority
                    className="aspect-square w-full object-cover"
                    style={{ filter: "saturate(0.92) contrast(1.03)" }}
                  />
                  {/* HUD overlay */}
                  <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-amber/10" />
                  <div className="pointer-events-none absolute left-2 top-2 font-mono text-[0.55rem] tracking-[0.15em] text-amber/80">
                    +REC
                  </div>
                  <div className="pointer-events-none absolute bottom-2 right-2 font-mono text-[0.55rem] tracking-[0.15em] text-cyan/80">
                    CAM 01
                  </div>
                </div>

                <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 font-mono text-[0.62rem] uppercase tracking-[0.1em]">
                  <div>
                    <dt className="text-faint">Discipline</dt>
                    <dd className="text-ink">Electrical Eng.</dd>
                  </div>
                  <div>
                    <dt className="text-faint">Focus</dt>
                    <dd className="text-ink">Robotics / AI</dd>
                  </div>
                  <div>
                    <dt className="text-faint">Degree</dt>
                    <dd className="text-ink">2023–2026</dd>
                  </div>
                  <div>
                    <dt className="text-faint">Status</dt>
                    <dd className="text-ok">Available</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================== TELEMETRY STRIP */}
        <section className="border-y border-line bg-panel/40">
          <div className="mx-auto grid max-w-6xl grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
            {telemetry.map((t, i) => (
              <Reveal
                key={t.label}
                delay={i * 60}
                className="border-b border-r border-line px-5 py-7 last:border-r-0"
              >
                <div className="flex items-baseline gap-1">
                  <span className="font-display text-3xl font-bold text-ink">
                    {t.value}
                  </span>
                  <span className="font-mono text-sm text-amber">{t.unit}</span>
                </div>
                <div className="mt-2 font-mono text-[0.62rem] uppercase leading-relaxed tracking-[0.1em] text-muted">
                  {t.label}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===================================================== MIMI ROBOT */}
        <section id="mimi" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <Reveal>
            <SectionHead
              index="PRJ-01"
              kicker="Featured System"
              title="Hey Mimi — AI Assistant Robot"
            />
          </Reveal>

          <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr]">
            <Reveal className="order-2 lg:order-1">
              <div className="flex flex-wrap items-center gap-2">
                {featured.stack.map((s) => (
                  <span
                    key={s}
                    className="border border-line px-2.5 py-1 font-mono text-[0.66rem] uppercase tracking-[0.08em] text-muted"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <p className="mt-6 text-[0.98rem] leading-relaxed text-muted">
                {featured.summary}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-faint">
                <span className="text-cyan">{featured.org}</span>
                <span className="text-line">·</span>
                <span>{featured.period}</span>
              </div>

              <ul className="mt-8 divide-y divide-line border-y border-line">
                {featured.subsystems.map((s) => (
                  <li
                    key={s.tag}
                    className="group flex gap-4 py-4 transition-colors hover:bg-panel/50"
                  >
                    <span className="mt-0.5 w-12 shrink-0 font-mono text-[0.66rem] font-semibold tracking-[0.06em] text-amber">
                      {s.tag}
                    </span>
                    <div>
                      <h3 className="font-display text-sm font-semibold text-ink">
                        {s.name}
                      </h3>
                      <p className="mt-1 text-[0.86rem] leading-relaxed text-muted">
                        {s.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* schematic panel */}
            <Reveal delay={120} className="order-1 lg:order-2">
              <div className="frame panel p-5 sm:p-7 lg:sticky lg:top-28">
                <span className="corner tl" />
                <span className="corner tr" />
                <span className="corner bl" />
                <span className="corner br" />
                <div className="mb-5 flex items-center justify-between font-mono text-[0.62rem] uppercase tracking-[0.16em]">
                  <span className="flex items-center gap-2 text-amber">
                    <ChipIcon className="h-4 w-4" /> System Architecture
                  </span>
                  <span className="text-faint">REV 2.6</span>
                </div>
                <Schematic />
                <div className="mt-5 grid grid-cols-3 gap-3 border-t border-line pt-4 font-mono text-[0.6rem] uppercase tracking-[0.08em]">
                  <div>
                    <div className="text-faint">Compute</div>
                    <div className="text-ink">RPi 4 · ARM64</div>
                  </div>
                  <div>
                    <div className="text-faint">Middleware</div>
                    <div className="text-ink">ROS2</div>
                  </div>
                  <div>
                    <div className="text-faint">Grade</div>
                    <div className="text-ok">18 / 20</div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ====================================================== WORK GRID */}
        <section id="work" className="border-t border-line bg-panel/30">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
            <Reveal>
              <SectionHead
                index="LOG"
                kicker="Experience Log"
                title="Internships & Projects"
              />
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2">
              {projects.map((p, i) => (
                <Reveal key={p.code} delay={(i % 2) * 90} as="article">
                  <article className="bracket group h-full border border-line bg-panel p-6 transition-colors hover:border-amber/50">
                    <div className="flex items-center justify-between font-mono text-[0.62rem] uppercase tracking-[0.14em]">
                      <span className="text-amber">{p.code}</span>
                      <span className="border border-line px-2 py-0.5 text-faint">
                        {p.kind}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-amber">
                      {p.title}
                    </h3>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-2 font-mono text-[0.68rem] text-cyan">
                      <span>{p.org}</span>
                      <span className="text-line">·</span>
                      <span className="text-faint">{p.period}</span>
                    </div>
                    <p className="mt-4 text-[0.87rem] leading-relaxed text-muted">
                      {p.detail}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="bg-panelhi px-2 py-0.5 font-mono text-[0.62rem] tracking-[0.04em] text-muted"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================== SYSTEMS / SKILLS */}
        <section id="systems" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <Reveal>
            <SectionHead
              index="CAP"
              kicker="Capability Matrix"
              title="Systems & Skills"
            />
          </Reveal>

          <div className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((g, i) => (
              <Reveal key={g.tag} delay={(i % 3) * 70}>
                <div className="h-full bg-panel p-6">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold tracking-[0.1em] text-amber">
                      {g.tag}
                    </span>
                    <span className="h-px flex-1 bg-line" />
                    <span className="font-mono text-[0.6rem] text-faint">
                      {String(g.items.length).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-base font-semibold text-ink">
                    {g.name}
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {g.items.map((it) => (
                      <li
                        key={it}
                        className="border border-line px-2 py-1 font-mono text-[0.66rem] text-muted transition-colors hover:border-amber/40 hover:text-ink"
                      >
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===================================================== PROFILE */}
        <section id="profile" className="border-t border-line bg-panel/30">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
            <Reveal>
              <SectionHead
                index="BIO"
                kicker="Operator Profile"
                title="Education & Background"
              />
            </Reveal>

            <div className="grid gap-10 lg:grid-cols-2">
              {/* education + activities */}
              <Reveal>
                <div className="space-y-8">
                  <div>
                    <h3 className="label mb-4">Education</h3>
                    <ul className="space-y-4">
                      {education.map((e) => (
                        <li
                          key={e.degree}
                          className="border-l-2 border-amber/40 pl-4"
                        >
                          <div className="font-mono text-[0.66rem] tracking-[0.1em] text-faint">
                            {e.period}
                          </div>
                          <div className="mt-1 font-display text-base font-semibold text-ink">
                            {e.degree}
                          </div>
                          <div className="text-[0.86rem] text-amber">
                            {e.track}
                          </div>
                          <div className="mt-0.5 text-[0.82rem] text-muted">
                            {e.school}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="label mb-4">Activities & Interests</h3>
                    <ul className="space-y-2">
                      {activities.map((a) => (
                        <li
                          key={a}
                          className="flex items-start gap-3 text-[0.88rem] text-muted"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 bg-amber" />
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>

              {/* languages */}
              <Reveal delay={120}>
                <div>
                  <h3 className="label mb-4">Languages</h3>
                  <ul className="space-y-5">
                    {languages.map((l) => (
                      <li key={l.name}>
                        <div className="mb-2 flex items-baseline justify-between">
                          <span className="font-display text-base font-semibold text-ink">
                            {l.name}
                          </span>
                          <span className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-amber">
                            {l.level}
                          </span>
                        </div>
                        {/* signal-bar meter */}
                        <div className="flex gap-1" aria-hidden="true">
                          {Array.from({ length: 20 }).map((_, idx) => (
                            <span
                              key={idx}
                              className={`h-3 flex-1 ${
                                idx < Math.round(l.value / 5)
                                  ? "bg-amber"
                                  : "bg-line"
                              }`}
                            />
                          ))}
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="frame panel mt-10 p-5">
                    <span className="corner tl" />
                    <span className="corner br" />
                    <div className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-faint">
                      Field Note
                    </div>
                    <p className="mt-2 text-[0.9rem] leading-relaxed text-muted">
                      Eager to begin an{" "}
                      <span className="text-ink">
                        international engineering career
                      </span>{" "}
                      contributing to technologies that improve lives — from the
                      factory floor to autonomous robots.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ===================================================== CONTACT */}
        <section id="contact" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <Reveal>
            <div className="frame panel relative overflow-hidden p-8 sm:p-12">
              <span className="corner tl" />
              <span className="corner tr" />
              <span className="corner bl" />
              <span className="corner br" />

              <div className="eyebrow mb-5 flex items-center gap-2">
                <span className="dot" /> CHANNEL OPEN
              </div>
              <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
                Let&apos;s build something
                <br />
                that <span className="glow-amber">moves</span>.
              </h2>
              <p className="mt-5 max-w-lg text-[0.96rem] leading-relaxed text-muted">
                Open to international engineering roles in robotics, embedded
                systems, automation and AI. The fastest way to reach me is below.
              </p>

              <div className="mt-10 grid gap-3 sm:grid-cols-2">
                <ContactRow
                  icon={<MailIcon />}
                  label="Email"
                  value={identity.email}
                  href={`mailto:${identity.email}`}
                />
                <ContactRow
                  icon={<PhoneIcon />}
                  label="Phone"
                  value={identity.phone}
                  href={`tel:${identity.phone.replace(/\s/g, "")}`}
                />
                <ContactRow
                  icon={<GithubIcon />}
                  label="GitHub"
                  value={identity.githubLabel}
                  href={identity.github}
                  external
                />
                <ContactRow
                  icon={<LinkedinIcon />}
                  label="LinkedIn"
                  value={identity.linkedinLabel}
                  href={identity.linkedin}
                  external
                />
              </div>

              <div className="mt-8 flex items-center gap-3 border-t border-line pt-6 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-faint">
                <PinIcon className="h-4 w-4 text-amber" />
                {identity.location}
                <span className="text-line">·</span>
                <span className="text-cyan">UTC+1</span>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ===================================================== FOOTER */}
        <footer className="border-t border-line">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-faint sm:flex-row sm:px-8">
            <span>
              © {new Date().getFullYear()} {identity.name}
            </span>
            <span className="flex items-center gap-2">
              <span className="dot" /> All systems nominal
            </span>
            <span>Built with Next.js · Operator-console design</span>
          </div>
        </footer>
      </main>
    </>
  );
}

/* ----- contact row ----- */
function ContactRow({
  icon,
  label,
  value,
  href,
  external,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="bracket group flex items-center gap-4 border border-line bg-panel/60 px-5 py-4 transition-colors hover:border-amber/50 hover:bg-panel"
    >
      <span className="text-amber transition-transform group-hover:scale-110">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block font-mono text-[0.6rem] uppercase tracking-[0.16em] text-faint">
          {label}
        </span>
        <span className="block truncate font-mono text-sm text-ink transition-colors group-hover:text-amber">
          {value}
        </span>
      </span>
      <ArrowIcon className="ml-auto h-4 w-4 shrink-0 text-faint transition-all group-hover:translate-x-1 group-hover:text-amber" />
    </a>
  );
}
