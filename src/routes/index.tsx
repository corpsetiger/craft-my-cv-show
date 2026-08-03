import { createFileRoute } from '@tanstack/react-router'
import portraitAsset from "@/assets/nomer-portrait.jpg.asset.json";
import {
  Facebook,
  Mail,
  Phone,
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
  Code2,
  Database,
  GraduationCap,
  Sparkles,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nomer Aleviado — Full Stack PHP & React Web Developer" },
      {
        name: "description",
        content:
          "Full Stack PHP Developer specializing in enterprise HRIS platforms with Laravel, React, TypeScript, MySQL and Docker. Based in Bataan, Philippines.",
      },
      { property: "og:title", content: "Nomer Aleviado — Full Stack Web Developer" },
      {
        property: "og:description",
        content:
          "Building reliable HRIS and enterprise web systems with Laravel, React and TypeScript.",
      },
    ],
  }),
  component: Portfolio,
});

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const contactChannels = [
  {
    label: "Email",
    value: "aleviado.nomer@gmail.com",
    action: "Send email",
    href: "mailto:aleviado.nomer@gmail.com",
    Icon: Mail,
    external: false,
  },
  {
    label: "Phone",
    value: "+63 915-644-4396",
    action: "Call now",
    href: "tel:+639156444396",
    Icon: Phone,
    external: false,
  },
  {
    label: "Facebook",
    value: "facebook.com/nmraleviado",
    action: "Visit profile",
    href: "https://facebook.com/nmraleviado",
    Icon: Facebook,
    external: true,
  },
];

const skills = [
  { label: "Languages", items: "PHP, JavaScript, TypeScript, SQL, Kotlin, Java" },
  { label: "Frameworks", items: "Laravel, CakePHP, React.js, Bootstrap, jQuery" },
  { label: "Databases", items: "MySQL, SQL, NoSQL" },
  { label: "Tools", items: "Git, GitHub, Docker, Postman, Jira, Android Studio, Composer" },
  {
    label: "Concepts",
    items: "REST APIs, MVC, OOP, Database Design, JWT Auth, System Integration",
  },
];

const projects = [
  { name: "KSU HRIS", tag: "Payroll & Timekeeping" },
  { name: "NCIP HRIS", tag: "Records Management" },
  { name: "ARTA HRIS", tag: "Employee Self-Service" },
  { name: "MGB HRIS", tag: "Recruitment Module" },
];

const experience = [
  {
    company: "Doña Alejandra, Inc.",
    role: "PHP Web Developer",
    period: "2024 – 2026",
    detail:
      "Designed, developed and maintained Human Resource Information Systems across four government projects: KSU, NCIP, ARTA and MGB HRIS.",
  },
  {
    company: "EASTWOODS Professional College of Science and Technology",
    role: "College IT Instructor",
    period: "2019 – 2026",
    detail:
      "Taught Database Management Systems, Object-Oriented Programming, Automata Theory and Web Development.",
  },
  {
    company: "EASTWOODS Professional College of Science and Technology",
    role: "MIS Coordinator",
    period: "2023 – 2024",
    detail:
      "Managed institutional information systems and databases, provided technical support and monitored data accuracy, performance and information security.",
  },
];

function Portfolio() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#top" className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary font-display text-xs font-bold text-primary-foreground">
              NA
            </span>
            <span className="font-display text-sm font-bold tracking-tight">
              Nomer Diolola Aleviado
            </span>
          </a>
          <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="transition-colors hover:text-primary">
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Let's talk
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="hero-grid relative overflow-hidden">
        <div className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-accent-blue/20 blur-[140px]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:min-h-[38rem] md:grid-cols-2 md:py-28">
          <div>
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">
              <Sparkles className="h-4 w-4" /> Full Stack Developer
            </p>
            <h1 className="mt-5 font-display text-5xl font-bold leading-[1.05] sm:text-6xl">
              Nomer Diolola
              <br />
              Aleviado
            </h1>
            <p className="mt-6 text-xl font-medium text-primary">
              Full Stack PHP Developer / Web Developer
            </p>
            <p className="mt-5 max-w-lg leading-relaxed text-muted-foreground">
              Full Stack PHP Developer building scalable, maintainable web software — from
              enterprise HRIS modules to legacy system integrations — with Laravel, React, and
              TypeScript.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                View work <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center rounded-md border border-border bg-surface px-6 py-3 text-sm font-semibold transition-colors hover:border-primary"
              >
                Get in touch
              </a>
            </div>
            <div className="mt-8 flex items-center gap-3">
              {[
                { href: "mailto:aleviado.nomer@gmail.com", label: "Email", Icon: Mail },
                { href: "tel:+639156444396", label: "Phone", Icon: Phone },
                { href: "https://fb.com/nmraleviado", label: "Facebook", Icon: Facebook },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Monogram card */}
          <div className="relative mx-auto aspect-square w-full max-w-md rounded-3xl border border-border bg-gradient-to-br from-surface via-background to-surface-2">
            <span className="absolute right-6 top-6 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Code2 className="h-5 w-5" />
            </span>
            <span className="absolute left-4 top-1/4 rounded-full bg-background px-4 py-1.5 text-xs font-medium shadow-lg">
              Laravel
            </span>
            <span className="absolute right-2 top-[45%] rounded-full bg-background px-4 py-1.5 text-xs font-medium shadow-lg">
              React
            </span>
            <span className="absolute bottom-8 left-1/2 -translate-x-1/2 rounded-full bg-background px-4 py-1.5 text-xs font-medium shadow-lg">
              TypeScript
            </span>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative h-52 w-52 overflow-hidden rounded-full border-2 border-primary/60 bg-background/40 shadow-2xl">
                <img
                  src={portraitAsset.url}
                  alt="Nomer Diolola Aleviado"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-6 pb-16">
        {/* About / stats */}
        <section
          id="about"
          className="mt-24 grid gap-12 rounded-2xl border border-border bg-surface p-8 md:grid-cols-2 md:p-12"
        >
          <div>
            <p className="eyebrow">About me</p>
            <h2 className="mt-4 text-xl font-medium leading-snug">
              Reliable, scalable software that improves how organizations actually work.
            </h2>
          </div>
          <div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              I enjoy solving complex technical challenges, integrating third-party systems,
              optimizing database performance and delivering high-quality solutions through clean,
              maintainable code. I am a collaborative team player committed to continuous learning
              and adapting to new technologies.
            </p>
            <div className="mt-8 flex gap-12">
              <div>
                <p className="font-display text-3xl font-bold text-primary">7+</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Years in
                  <br />
                  IT & Development
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-primary">4</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Government HRIS
                  <br />
                  Projects Delivered
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Roles */}
        <section className="mt-6 grid gap-6 sm:grid-cols-3">
          <div className="rounded-2xl bg-primary p-7 text-primary-foreground">
            <Code2 className="h-5 w-5" />
            <p className="mt-14 font-display text-lg font-bold leading-tight">
              Full Stack
              <br />
              Developer.
            </p>
            <p className="mt-1 text-xs opacity-70">Laravel · React</p>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-7">
            <Database className="h-5 w-5 text-primary" />
            <p className="mt-14 font-display text-lg font-bold leading-tight">
              Database
              <br />
              Engineer.
            </p>
            <p className="mt-1 text-xs text-muted-foreground">MySQL · Design & Tuning</p>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-7">
            <GraduationCap className="h-5 w-5 text-primary" />
            <p className="mt-14 font-display text-lg font-bold leading-tight">
              IT
              <br />
              Instructor.
            </p>
            <p className="mt-1 text-xs text-muted-foreground">DBMS · OOP · Web</p>
          </div>
        </section>

        {/* Works */}
        <section id="projects" className="mt-24">
          <p className="eyebrow">Selected works</p>
          <h2 className="mt-4 text-2xl font-medium">Enterprise HRIS platforms.</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {projects.map((p) => (
              <div
                key={p.name}
                className="group rounded-2xl border border-border bg-surface p-8 transition-colors hover:border-primary"
              >
                <p className="text-xs uppercase tracking-widest text-muted-foreground">{p.tag}</p>
                <p className="mt-6 font-display text-xl font-bold">{p.name}</p>
                <span className="mt-4 inline-block h-1 w-8 rounded-full bg-primary transition-all group-hover:w-14" />
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="mt-24">
          <p className="eyebrow">Experience</p>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {experience.map((e) => (
              <div key={e.role + e.period} className="grid gap-4 py-8 md:grid-cols-[1fr_2fr]">
                <div>
                  <p className="font-display text-base font-bold">{e.role}</p>
                  <p className="mt-1 text-xs text-primary">{e.period}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">{e.company}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{e.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="mt-24">
          <p className="eyebrow">Technical skills</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {skills.map((s) => (
              <div key={s.label} className="rounded-2xl border border-border bg-surface p-6">
                <p className="text-xs uppercase tracking-widest text-primary">{s.label}</p>
                <p className="mt-2 text-sm text-muted-foreground">{s.items}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mt-24">
          <p className="eyebrow">Education</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-surface p-8">
              <p className="font-display text-base font-bold">
                Master of Information Technology (12 units)
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Bataan Peninsula State University
              </p>
              <p className="mt-1 text-xs text-primary">2024 – 2025</p>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-8">
              <p className="font-display text-base font-bold">BS in Computer Science</p>
              <p className="mt-2 text-sm text-muted-foreground">
                EASTWOODS Professional College of Science and Technology
              </p>
              <p className="mt-1 text-xs text-primary">2018 – 2019</p>
            </div>
          </div>
        </section>

      </main>

      {/* Contact */}
      <section id="contact" className="border-t border-border/60 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="eyebrow">Contact</p>
          <h2 className="mt-4 font-display text-4xl font-bold leading-tight sm:text-5xl">
            Let's build something reliable
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
            Open to Full Stack PHP / Web Developer roles and project work. Reach me through any
            channel below.
          </p>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {contactChannels.map(({ label, value, action, href, Icon, external }) => (
              <a
                key={label}
                href={href}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                className="group rounded-xl border border-border bg-surface p-6 transition-colors hover:border-primary"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Icon className="h-5 w-5" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
                </div>
                <p className="mt-8 text-xs uppercase tracking-widest text-muted-foreground">
                  {label}
                </p>
                <p className="mt-1 text-sm font-medium">{value}</p>
                <p className="mt-4 text-sm font-semibold text-primary">{action}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/60">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary font-display text-xs font-bold text-primary-foreground">
                NA
              </span>
              <span className="font-display text-sm font-bold">Nomer Diolola Aleviado</span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Full Stack PHP Developer / Web Developer
            </p>
          </div>
          <div className="flex items-center gap-3">
            {[
              { href: "mailto:aleviado.nomer@gmail.com", label: "Email", Icon: Mail },
              { href: "tel:+639156444396", label: "Phone", Icon: Phone },
              { href: "https://facebook.com/nmraleviado", label: "Facebook", Icon: Facebook },
              { href: "#top", label: "Back to top", Icon: ArrowUp },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div className="border-t border-border/60 py-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Nomer Diolola Aleviado. All rights reserved.
        </div>
      </footer>

    </div>
  );
}
