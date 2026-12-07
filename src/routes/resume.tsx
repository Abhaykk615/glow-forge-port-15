import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Github, Mail, MapPin, Phone, Printer } from "lucide-react";
import { Navbar } from "@/components/portfolio/Navbar";
import { Footer, BackToTop } from "@/components/portfolio/Footer";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Resume — Abhay Kumar" },
      {
        name: "description",
        content:
          "Resume of Abhay Kumar — Software Engineer and Full Stack Developer skilled in React, Next.js, TypeScript, Node.js, Express.js, and MongoDB.",
      },
    ],
  }),
  component: ResumePage,
});

const RESUME_EXPERIENCE = [
  {
    role: "Web Development Intern",
    company: "Webiizy Solutions",
    period: "Mar 2026 – Present",
    bullets: [
      "Built the official company website end-to-end using React, TypeScript, Tailwind CSS, and Vite.",
      "Delivered a responsive UI with a clean GitHub workflow.",
    ],
  },
  {
    role: "Frontend Developer Intern",
    company: "AERODIP Private Limited",
    period: "Jun 2026 – Jul 2026",
    bullets: [
      "Contributed to YugaiPay and DITERNOX products.",
      "Converted Figma designs into production-ready interfaces and built reusable components with React, TypeScript, Tailwind CSS, and Vite.",
    ],
  },
];

const RESUME_PROJECTS = [
  {
    name: "Interview AI – AI-Powered Interview Preparation Platform",
    stack: "React.js, Node.js, Express.js, MongoDB, Gemini AI",
    liveUrl: "https://interview-ai-five-smoky.vercel.app/",
    githubUrl: "https://github.com/Abhaykk615/Interview-Ai",
    bullets: [
      "Developed a full-stack AI-powered platform that analyzes resumes against job descriptions to generate personalized interview preparation strategies.",
      "Integrated Google Gemini AI to generate match scores, skill gaps, technical and behavioral interview questions, and preparation roadmaps.",
      "Implemented secure authentication using JWT, HTTP-only cookies, bcrypt password hashing, and protected REST APIs.",
      "Built PDF resume parsing using Multer and pdf-parse, MongoDB data persistence with Mongoose, and ATS-friendly resume PDF generation using Puppeteer.",
    ],
  },
  {
    name: "AI Resume Builder",
    stack: "Next.js, Node.js, MongoDB, REST APIs",
    liveUrl: "https://my-frontend-11e2.onrender.com/",
    bullets: [
      "Built an AI-powered full-stack resume generation platform with user authentication, scalable backend REST APIs, and MongoDB storage.",
    ],
  },
  {
    name: "YugaiPay",
    stack: "React, TypeScript, Tailwind CSS, Vite",
    liveUrl: "https://yugaipay.com/",
    bullets: [
      "Built a production-ready fintech frontend from Figma with reusable UI components, financial dashboards, and responsive layouts.",
    ],
  },
  {
    name: "AI Notepad",
    stack: "React, Node.js, MongoDB, Gemini API",
    liveUrl: "https://notepad-nttv.onrender.com/",
    bullets: [
      "Built a secure note management application with AI-powered summarization, smart search, and cloud synchronization.",
    ],
  },
];

const SKILL_ROWS = [
  { label: "Languages", items: "C++, Python, JavaScript, TypeScript, SQL" },
  { label: "Frontend", items: "HTML, CSS, React, Next.js, Tailwind CSS" },
  { label: "Backend", items: "Node.js, Express.js, REST APIs" },
  { label: "Databases", items: "MongoDB, PostgreSQL, MySQL, Firestore" },
  { label: "Tools & Platforms", items: "Git, GitHub, Firebase, VS Code, Postman" },
];

const ACHIEVEMENTS = [
  "450+ DSA problems solved · LeetCode Rating 1621",
  "Oracle AI Foundations Certified",
  "Deloitte Virtual Internship",
  "GFG 160 Days Challenge",
  "Core Coordinator · SCOIT Technical Club",
];

function ResumePage() {
  return (
    <main className="relative min-h-screen bg-[#0B0B0B] text-foreground">
      <div className="no-print">
        <Navbar />
      </div>

      <section className="relative pb-24 pt-28 sm:pt-36 print:py-0">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 print:max-w-none print:px-0">
          {/* Top action bar */}
          <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft size={14} /> Back to home
            </Link>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-md bg-brand-coral px-5 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110"
              style={{ boxShadow: "0 10px 30px -10px color-mix(in oklab, var(--brand-coral) 60%, transparent)" }}
            >
              <Printer size={16} />
              Print / Save PDF
            </button>
          </div>

          {/* Resume Document */}
          <article className="resume-sheet rounded-3xl border border-white/10 bg-[#121216] p-6 shadow-2xl sm:p-10 print:rounded-none print:border-0 print:bg-white print:p-0 print:text-black">
            {/* Header */}
            <header className="border-b border-white/10 pb-6 print:border-gray-300">
              <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl print:text-black">
                Abhay Kumar
              </h1>
              <p className="mt-1 text-base font-medium text-brand-coral print:text-gray-700">
                Software Engineer · Full Stack Developer
              </p>

              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground print:text-gray-700">
                <a href="mailto:abhaykk615@gmail.com" className="inline-flex items-center gap-1.5 hover:text-foreground">
                  <Mail size={13} /> abhaykk615@gmail.com
                </a>
                <a href="tel:+918355083040" className="inline-flex items-center gap-1.5 hover:text-foreground">
                  <Phone size={13} /> +91 8355083040
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={13} /> India · Open to Remote
                </span>
                <a
                  href="https://github.com/Abhaykk615"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-foreground"
                >
                  <Github size={13} /> github.com/Abhaykk615
                </a>
              </div>
            </header>

            {/* Summary */}
            <section className="mt-6">
              <h2 className="font-display text-xs font-semibold uppercase tracking-widest text-brand-coral print:text-gray-900">
                Summary
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground print:text-gray-800">
                B.Tech Information Technology student at BIET Jhansi (AKTU · CGPA 7.92) passionate about building
                scalable, responsive, production-ready web applications with React, Next.js, TypeScript, Node.js,
                Express.js, and MongoDB. Strong foundation in data structures and algorithms with 450+ problems solved.
              </p>
            </section>

            {/* Experience */}
            <section className="mt-7">
              <h2 className="font-display text-xs font-semibold uppercase tracking-widest text-brand-coral print:text-gray-900">
                Experience
              </h2>
              <div className="mt-3 space-y-5">
                {RESUME_EXPERIENCE.map((exp) => (
                  <div key={exp.company}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <span className="font-display text-base font-semibold">{exp.role}</span>
                        <span className="text-sm text-muted-foreground print:text-gray-700"> · {exp.company}</span>
                      </div>
                      <span className="text-xs text-muted-foreground print:text-gray-600">{exp.period}</span>
                    </div>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground print:text-gray-800">
                      {exp.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Projects */}
            <section className="mt-7">
              <h2 className="font-display text-xs font-semibold uppercase tracking-widest text-brand-coral print:text-gray-900">
                Projects
              </h2>
              <div className="mt-3 space-y-5">
                {RESUME_PROJECTS.map((proj) => (
                  <div key={proj.name}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <span className="font-display text-base font-semibold">{proj.name}</span>
                        <span className="ml-2 text-xs text-muted-foreground print:text-gray-600">
                          ({proj.stack})
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-brand-coral hover:underline print:text-gray-800"
                          >
                            Live <ArrowUpRight size={12} className="no-print" />
                          </a>
                        )}
                        {proj.githubUrl && (
                          <a
                            href={proj.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground hover:underline print:text-gray-800"
                          >
                            GitHub <Github size={12} className="no-print" />
                          </a>
                        )}
                      </div>
                    </div>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground print:text-gray-800">
                      {proj.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Technical Skills */}
            <section className="mt-7">
              <h2 className="font-display text-xs font-semibold uppercase tracking-widest text-brand-coral print:text-gray-900">
                Technical Skills
              </h2>
              <div className="mt-3 space-y-1.5 text-sm">
                {SKILL_ROWS.map((row) => (
                  <div key={row.label} className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                    <span className="min-w-[140px] font-medium text-foreground print:text-black">
                      {row.label}:
                    </span>
                    <span className="text-muted-foreground print:text-gray-800">{row.items}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Education */}
            <section className="mt-7">
              <h2 className="font-display text-xs font-semibold uppercase tracking-widest text-brand-coral print:text-gray-900">
                Education
              </h2>
              <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <div className="font-display text-base font-semibold">
                    Bachelor of Technology in Information Technology
                  </div>
                  <div className="text-sm text-muted-foreground print:text-gray-700">
                    BIET Jhansi · AKTU
                  </div>
                </div>
                <div className="text-right text-sm">
                  <div className="text-xs text-muted-foreground print:text-gray-600">2022 – 2026</div>
                  <div className="font-semibold">CGPA: 7.92</div>
                </div>
              </div>
            </section>

            {/* Achievements & Coding Profiles */}
            <section className="mt-7">
              <h2 className="font-display text-xs font-semibold uppercase tracking-widest text-brand-coral print:text-gray-900">
                Achievements & Profiles
              </h2>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground print:text-gray-800">
                {ACHIEVEMENTS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          </article>
        </div>
      </section>

      <div className="no-print">
        <Footer />
        <BackToTop />
      </div>
    </main>
  );
}
