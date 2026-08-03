import { createFileRoute } from "@tanstack/react-router";
import { Facebook, Mail, Phone, ArrowRight, Code2, Database, GraduationCap } from "lucide-react";
import portrait from "@/assets/nomer-portrait.jpg.asset.json";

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
    <main className="mx-auto max-w-6xl px-6 py-10 md:py-16">
      {/* Hero */}
      <section className="grid gap-10 md:grid-cols-2 md:gap-14">
        <div className="relative flex flex-col justify-end">
          <div className="mb-8 h-9 w-9 rounded-md bg-primary" />
          <h1 className="text-5xl font-bold leading-[0.95] sm:text-6xl">
            Nomer
            <br />
            Aleviado.
          </h1>
          <div className="my-6 h-1 w-14 bg-primary" />
          <div className="flex items-center gap-5 text-muted-foreground">
            <a href="mailto:aleviado.nomer@gmail.com" aria-label="Email">
              <Mail className="h-4 w-4 transition-colors hover:text-primary" />
            </a>
            <a href="tel:+639156444396" aria-label="Phone">
              <Phone className="h-4 w-4 transition-colors hover:text-primary" />
            </a>
            <a
              href="https://fb.com/nmraleviado"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <Facebook className="h-4 w-4 transition-colors hover:text-primary" />
            </a>
          </div>
          <img
            src={portrait.url}
            alt="Portrait of Nomer Diolola Aleviado"
            className="mt-8 w-full max-w-xs rounded-sm object-cover md:absolute md:bottom-0 md:right-[-4rem] md:mt-0 md:w-56"
          />
        </div>

        <div className="md:pt-24">
          <nav className="mb-12 flex gap-7 text-sm">
            <a href="#about" className="border-b-2 border-primary pb-1 font-medium">
              About
            </a>
            <a href="#works" className="pb-1 text-muted-foreground hover:text-foreground">
              Works
            </a>
            <a href="#contact" className="pb-1 text-muted-foreground hover:text-foreground">
              Contact
            </a>
          </nav>
          <p className="eyebrow">Introduction</p>
          <h2 className="mt-4 text-2xl font-medium leading-snug">
            Full Stack Web Developer, based in Bataan, Philippines.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
            I build and maintain enterprise Human Resource Information Systems — payroll,
            timekeeping, recruitment, records management and employee self-service — using Laravel,
            React, TypeScript, MySQL and Docker.
          </p>
          <a href="#about" className="link-accent mt-7 inline-flex items-center gap-2 text-sm">
            My story <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* About / stats */}
      <section id="about" className="mt-24 grid gap-12 bg-surface p-8 md:grid-cols-2 md:p-12">
        <div>
          <p className="eyebrow">About me</p>
          <h3 className="mt-4 text-xl font-medium leading-snug">
            Reliable, scalable software that improves how organizations actually work.
          </h3>
        </div>
        <div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            I enjoy solving complex technical challenges, integrating third-party systems,
            optimizing database performance and delivering high-quality solutions through clean,
            maintainable code. I am a collaborative team player committed to continuous learning and
            adapting to new technologies.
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
        <div className="bg-primary p-7 text-primary-foreground">
          <Code2 className="h-5 w-5" />
          <p className="mt-14 font-display text-lg font-bold leading-tight">
            Full Stack
            <br />
            Developer.
          </p>
          <p className="mt-1 text-xs opacity-70">Laravel · React</p>
        </div>
        <div className="bg-surface p-7">
          <Database className="h-5 w-5 text-primary" />
          <p className="mt-14 font-display text-lg font-bold leading-tight">
            Database
            <br />
            Engineer.
          </p>
          <p className="mt-1 text-xs text-muted-foreground">MySQL · Design & Tuning</p>
        </div>
        <div className="bg-surface p-7">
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
      <section id="works" className="mt-24">
        <p className="eyebrow">Selected works</p>
        <h3 className="mt-4 text-2xl font-medium">Enterprise HRIS platforms.</h3>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {projects.map((p) => (
            <div
              key={p.name}
              className="group border border-border bg-surface p-8 transition-colors hover:border-primary"
            >
              <p className="text-xs uppercase tracking-widest text-muted-foreground">{p.tag}</p>
              <p className="mt-6 font-display text-xl font-bold">{p.name}</p>
              <span className="mt-4 inline-block h-1 w-8 bg-primary transition-all group-hover:w-14" />
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="mt-24">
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
      <section className="mt-24">
        <p className="eyebrow">Technical skills</p>
        <div className="mt-8 grid gap-px bg-border sm:grid-cols-2">
          {skills.map((s) => (
            <div key={s.label} className="bg-background p-6">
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
          <div className="bg-surface p-8">
            <p className="font-display text-base font-bold">
              Master of Information Technology (12 units)
            </p>
            <p className="mt-2 text-sm text-muted-foreground">Bataan Peninsula State University</p>
            <p className="mt-1 text-xs text-primary">2024 – 2025</p>
          </div>
          <div className="bg-surface p-8">
            <p className="font-display text-base font-bold">
              BS in Computer Science
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              EASTWOODS Professional College of Science and Technology
            </p>
            <p className="mt-1 text-xs text-primary">2018 – 2019</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mt-24 bg-surface p-8 md:p-12">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="eyebrow">Contact</p>
            <h3 className="mt-4 font-display text-2xl font-bold leading-tight">
              Any type of query
              <br />& discussion.
            </h3>
          </div>
          <div className="space-y-4 text-sm">
            <a href="mailto:aleviado.nomer@gmail.com" className="link-accent block w-fit">
              aleviado.nomer@gmail.com
            </a>
            <a href="tel:+639156444396" className="block text-muted-foreground">
              +63 915-644-4396
            </a>
            <a
              href="https://fb.com/nmraleviado"
              target="_blank"
              rel="noreferrer"
              className="block text-muted-foreground hover:text-foreground"
            >
              fb.com/nmraleviado
            </a>
          </div>
        </div>
      </section>

      <footer className="mt-12 pb-6 text-xs text-muted-foreground">
        © {new Date().getFullYear()} Nomer Diolola Aleviado
      </footer>
    </main>
  );
}
